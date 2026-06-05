import {
  ROWS, COLS, MAX_TILE_VALUE, MERGES_PER_LEVEL,
  SPECIAL_SPAWN_RATES, MOVES_PER_LEVEL, BASE_MOVES,
} from '../constants/game';

// ─── seeded RNG ───────────────────────────────────────────────
export function seededRand(seed) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

// ─── tile generation ──────────────────────────────────────────
export function maxTileForLevel(level) {
  return Math.min(3 + Math.floor(level / 2), MAX_TILE_VALUE);
}

export function generateTile(level, powers = {}, seed = undefined) {
  const r = seed !== undefined ? seededRand(seed) : Math.random();
  if (seed === undefined) {
    if (r < SPECIAL_SPAWN_RATES.BOMB && (powers.bomb ?? 0) > 0) return 'B';
    if (r < SPECIAL_SPAWN_RATES.WILD)   return 'W';
    if (r < SPECIAL_SPAWN_RATES.FREEZE) return 'F';
  }
  return 1 + Math.floor((seed !== undefined ? r : Math.random()) * maxTileForLevel(level));
}

export function generateQueue(level, powers, seed = undefined) {
  return [0, 1, 2].map(i =>
    generateTile(level, powers, seed !== undefined ? seed + i : undefined)
  );
}

// ─── board helpers ────────────────────────────────────────────
export function emptyBoard() {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
}

export function boardFull(grid) {
  return grid.every(row => row.every(cell => cell !== 0));
}

export function movesLeft(level) {
  return BASE_MOVES + level * MOVES_PER_LEVEL;
}

// ─── flood fill for connected same-value tiles ────────────────
export function flood(grid, r, c, val) {
  const visited = new Set();
  const stack = [[r, c]];
  const key = (a, b) => `${a},${b}`;
  visited.add(key(r, c));
  const result = [];
  while (stack.length) {
    const [cr, cc] = stack.pop();
    result.push([cr, cc]);
    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      const nr = cr + dr, nc = cc + dc;
      if (
        nr >= 0 && nr < ROWS &&
        nc >= 0 && nc < COLS &&
        !visited.has(key(nr, nc)) &&
        (grid[nr][nc] === val || grid[nr][nc] === 'F')
      ) {
        visited.add(key(nr, nc));
        stack.push([nr, nc]);
      }
    }
  }
  return result;
}

// ─── run all merges on board, return {grid, points, combos, leveled} ─
export function processMerges(grid, level, currentCombo = 0) {
  let totalPoints = 0;
  let mergeCount = 0;
  let combo = currentCombo;
  let newLevel = level;
  let totalMerges = 0;
  const mergeEvents = []; // [{row,col,val,group}] for animations

  let keepGoing = true;
  while (keepGoing) {
    keepGoing = false;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const v = grid[r][c];
        if (!v || v === 'F') continue;
        const group = flood(grid, r, c, v);
        if (group.length >= 3) {
          const nv = typeof v === 'number' ? Math.min(v + 1, MAX_TILE_VALUE) : 1;
          const pts = group.length * Math.pow(2, typeof v === 'number' ? v : 1) * newLevel;
          totalPoints += pts;
          combo++;
          mergeCount++;
          totalMerges++;
          mergeEvents.push({ row: group[0][0], col: group[0][1], val: nv, pts, combo, groupSize: group.length });
          group.forEach(([gr, gc]) => { grid[gr][gc] = 0; });
          grid[group[0][0]][group[0][1]] = nv;
          keepGoing = true;
        }
      }
    }
  }

  return { grid, totalPoints, mergeCount, combo, mergeEvents, newLevel };
}

// ─── bomb explosion ──────────────────────────────────────────
export function applyBomb(grid, r, c, level) {
  const cells = [[r, c]];
  for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]]) {
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) cells.push([nr, nc]);
  }
  let pts = 0;
  cells.forEach(([cr, cc]) => {
    if (grid[cr][cc] && grid[cr][cc] !== 0) {
      pts += Math.pow(2, typeof grid[cr][cc] === 'number' ? grid[cr][cc] : 1) * level;
      grid[cr][cc] = 0;
    }
  });
  return { grid, pts, cells };
}

// ─── wild morph ───────────────────────────────────────────────
export function applyWild(grid, r, c) {
  let max = typeof grid[r][c] === 'number' ? grid[r][c] : 1;
  for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && typeof grid[nr][nc] === 'number' && grid[nr][nc] > max) {
      max = grid[nr][nc];
    }
  }
  grid[r][c] = max;
  return { grid, newVal: max };
}

// ─── freeze tile ──────────────────────────────────────────────
export function applyFreeze(grid, r, c) {
  grid[r][c] = 'F';
  return { grid };
}

// ─── hint finder ──────────────────────────────────────────────
export function findHint(grid, queue) {
  for (let qi = 0; qi < queue.length; qi++) {
    const v = queue[qi];
    if (!v || typeof v !== 'number') continue;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (grid[r][c] !== 0) continue;
        for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && grid[nr][nc] === v) {
            return { queueIdx: qi, row: r, col: c, val: v };
          }
        }
      }
    }
  }
  return null;
}

// ─── level up check ───────────────────────────────────────────
export function checkLevelUp(totalMerges, level) {
  return totalMerges >= level * MERGES_PER_LEVEL;
}
