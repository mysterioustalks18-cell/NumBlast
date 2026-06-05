import { useState, useCallback, useRef } from 'react';
import * as Haptics from '../utils/haptics';
import {
  emptyBoard, generateQueue, generateTile,
  processMerges, applyBomb, applyWild, applyFreeze,
  findHint, checkLevelUp, boardFull, movesLeft,
} from '../utils/gameLogic';
import { DAILY_SEED, DAILY_REWARDS } from '../constants/game';

export function useGame(save, onSaveUpdate) {
  const [grid, setGrid] = useState(emptyBoard());
  const [queue, setQueue] = useState([]);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [combo, setCombo] = useState(0);
  const [totalMerges, setTotalMerges] = useState(0);
  const [selected, setSelected] = useState(null); // {type:'queue'|'power', idx?:number, power?:string}
  const [hint, setHint] = useState(null); // {row, col}
  const [message, setMessage] = useState('Tap a queue tile, then tap an empty cell');
  const [gameOver, setGameOver] = useState(false);
  const [mergeFlash, setMergeFlash] = useState([]); // [{row,col}] for flash animation
  const [isDaily, setIsDaily] = useState(false);

  const gridRef = useRef(grid);
  const levelRef = useRef(level);
  const comboRef = useRef(combo);
  const totalMergesRef = useRef(totalMerges);
  const scoreRef = useRef(score);

  function syncRefs(g, l, c, tm, sc) {
    gridRef.current = g;
    levelRef.current = l;
    comboRef.current = c;
    totalMergesRef.current = tm;
    scoreRef.current = sc;
  }

  const msg = useCallback((t) => setMessage(t), []);

  function startNew(seedOverride = undefined) {
    const g = emptyBoard();
    const q = generateQueue(1, save.powers, seedOverride);
    setGrid(g); setQueue(q);
    setScore(0); setLevel(1); setCombo(0);
    setTotalMerges(0); setSelected(null);
    setHint(null); setGameOver(false); setMergeFlash([]);
    setIsDaily(!!seedOverride);
    syncRefs(g, 1, 0, 0, 0);
    msg('Tap a queue tile, then tap an empty cell');
    onSaveUpdate(s => ({ ...s, stats: { ...s.stats, games: s.stats.games + 1 } }));
  }

  function startDaily() {
    startNew(DAILY_SEED);
    onSaveUpdate(s => {
      const today = new Date().getDay();
      const newStreak = [...s.streak];
      newStreak[(today + 6) % 7] = true;
      const newPowers = {
        bomb: (s.powers.bomb || 0) + DAILY_REWARDS.bomb,
        wild: (s.powers.wild || 0) + DAILY_REWARDS.wild,
        freeze: (s.powers.freeze || 0) + DAILY_REWARDS.freeze,
      };
      return {
        ...s,
        dailyDone: true,
        dailyDate: new Date().toDateString(),
        streak: newStreak,
        powers: newPowers,
        stats: { ...s.stats, dailyCount: s.stats.dailyCount + 1 },
      };
    });
  }

  function applyMergeResults(newGrid, newCombo, newTotalMerges, addedScore) {
    let newLevel = levelRef.current;
    if (checkLevelUp(newTotalMerges, newLevel)) {
      newLevel++;
      msg(`Level ${newLevel}! Harder tiles incoming! 🔥`);
    }

    const newScore = scoreRef.current + addedScore;
    const newBest = Math.max(save.best, newScore);

    setGrid(newGrid);
    setCombo(newCombo);
    setTotalMerges(newTotalMerges);
    setScore(newScore);
    setLevel(newLevel);
    syncRefs(newGrid, newLevel, newCombo, newTotalMerges, newScore);

    onSaveUpdate(s => ({
      ...s,
      best: newBest,
      cityPts: Math.max(s.cityPts, newScore),
      stats: {
        ...s.stats,
        merges: s.stats.merges + 1,
        maxCombo: Math.max(s.stats.maxCombo, newCombo),
        topScore: Math.max(s.stats.topScore, newScore),
        maxLevel: Math.max(s.stats.maxLevel, newLevel),
      },
    }));

    if (boardFull(newGrid)) {
      setGameOver(true);
      msg(`Board full! Score: ${newScore.toLocaleString()} — tap New Game`);
      Haptics.notificationError();
    }
  }

  function placeFromQueue(row, col) {
    if (!selected || selected.type !== 'queue') return;
    const qIdx = selected.idx;
    if (grid[row][col] !== 0) { msg('Cell is full — pick an empty one'); return; }

    const v = queue[qIdx];
    const newGrid = grid.map(r => [...r]);
    newGrid[row][col] = v;

    // flash
    setMergeFlash([{ row, col }]);
    setTimeout(() => setMergeFlash([]), 300);

    const newQueue = [...queue];
    newQueue[qIdx] = null;

    let newCombo = comboRef.current;
    let newTotalMerges = totalMergesRef.current;
    let addedScore = 0;

    if (v !== 'F') {
      const result = processMerges(newGrid, levelRef.current, newCombo);
      newGrid.splice(0, newGrid.length, ...result.grid);
      addedScore = result.totalPoints;
      newCombo = result.combo;
      newTotalMerges += result.mergeCount;

      if (result.mergeEvents.length > 0) {
        const flashes = result.mergeEvents.map(e => ({ row: e.row, col: e.col }));
        setMergeFlash(flashes);
        setTimeout(() => setMergeFlash([]), 350);
        Haptics.impactMedium();
        if (newCombo >= 5) msg(`x${newCombo} MEGA COMBO! +${addedScore.toLocaleString()} 🔥`);
        else if (newCombo >= 3) msg(`x${newCombo} combo! +${addedScore.toLocaleString()}`);
        else msg(`Merged! +${addedScore.toLocaleString()}`);
      } else {
        newCombo = 0;
        msg('Placed — build toward a merge!');
        Haptics.impactLight();
      }
    } else {
      newCombo = 0;
      msg('Frozen tile placed — matches any number!');
      Haptics.impactLight();
    }

    // refill queue
    const refilled = newQueue.map((t, i) =>
      t === null ? generateTile(levelRef.current, save.powers) : t
    );

    setQueue(refilled);
    setSelected(null);
    setHint(null);
    applyMergeResults(newGrid, newCombo, newTotalMerges, addedScore);
  }

  function usePowerOnCell(row, col) {
    if (!selected || selected.type !== 'power') return;
    const power = selected.power;
    const newGrid = grid.map(r => [...r]);
    let addedScore = 0;

    if (power === 'bomb') {
      const result = applyBomb(newGrid, row, col, levelRef.current);
      addedScore = result.pts;
      Haptics.notificationSuccess();
      msg(`BOOM! +${result.pts.toLocaleString()} 💥`);
      const afterMerge = processMerges(result.grid, levelRef.current, comboRef.current);
      newGrid.splice(0, newGrid.length, ...afterMerge.grid);
      addedScore += afterMerge.totalPoints;
      onSaveUpdate(s => ({ ...s, powers: { ...s.powers, bomb: Math.max(0, s.powers.bomb - 1) } }));
    } else if (power === 'wild') {
      if (newGrid[row][col] === 0) { msg('Tap a filled cell!'); return; }
      const result = applyWild(newGrid, row, col);
      Haptics.impactHeavy();
      msg(`Morphed to ${Math.pow(2, result.newVal)}! ✨`);
      const afterMerge = processMerges(result.grid, levelRef.current, comboRef.current);
      newGrid.splice(0, newGrid.length, ...afterMerge.grid);
      addedScore = afterMerge.totalPoints;
      onSaveUpdate(s => ({ ...s, powers: { ...s.powers, wild: Math.max(0, s.powers.wild - 1) } }));
    } else if (power === 'freeze') {
      if (newGrid[row][col] === 0) { msg('Tap a filled cell!'); return; }
      applyFreeze(newGrid, row, col);
      Haptics.impactLight();
      msg('Frozen! Counts as any number ❄️');
      onSaveUpdate(s => ({ ...s, powers: { ...s.powers, freeze: Math.max(0, s.powers.freeze - 1) } }));
    }

    setMergeFlash([{ row, col }]);
    setTimeout(() => setMergeFlash([]), 350);
    setSelected(null);
    setHint(null);
    applyMergeResults(newGrid, comboRef.current, totalMergesRef.current, addedScore);
  }

  function onCellPress(row, col) {
    if (gameOver) return;
    if (selected?.type === 'power') { usePowerOnCell(row, col); return; }
    if (selected?.type === 'queue') { placeFromQueue(row, col); return; }
    msg('Tap a queue tile first!');
  }

  function onQueuePress(idx) {
    if (gameOver || !queue[idx]) return;
    setSelected({ type: 'queue', idx });
    const v = queue[idx];
    const label = v === 'B' ? 'Bomb' : v === 'W' ? 'Wild' : v === 'F' ? 'Freeze' : Math.pow(2, v);
    msg(`Place ${label} — tap an empty cell`);
    setHint(null);
    Haptics.selection();
  }

  function onPowerPress(power) {
    if (!save.powers[power]) return;
    if (selected?.type === 'power' && selected.power === power) {
      setSelected(null);
      msg('Power deselected');
    } else {
      setSelected({ type: 'power', power });
      const msgs = {
        bomb: 'Tap any cell to detonate a 3×3 explosion 💥',
        wild: 'Tap a filled cell to morph it ✨',
        freeze: 'Tap a filled cell to freeze it ❄️',
      };
      msg(msgs[power]);
    }
    Haptics.selection();
  }

  function onHintPress() {
    const h = findHint(grid, queue);
    if (h) {
      setSelected({ type: 'queue', idx: h.queueIdx });
      setHint({ row: h.row, col: h.col });
      msg(`Hint: place ${Math.pow(2, h.val)} here for a merge!`);
    } else {
      msg('No immediate merges — build toward bigger clusters!');
    }
    Haptics.selection();
  }

  return {
    grid, queue, score, level, combo, totalMerges,
    selected, hint, message, gameOver, mergeFlash, isDaily,
    startNew, startDaily,
    onCellPress, onQueuePress, onPowerPress, onHintPress,
  };
}
