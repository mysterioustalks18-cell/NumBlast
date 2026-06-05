export const ROWS = 6;
export const COLS = 6;
export const QUEUE_SIZE = 3;
export const BASE_MOVES = 20;
export const MOVES_PER_LEVEL = 2;
export const MERGES_PER_LEVEL = 8;
export const MAX_TILE_VALUE = 12;

export const SPECIAL_SPAWN_RATES = {
  BOMB: 0.04,
  WILD: 0.07,
  FREEZE: 0.09,
};

export const POWER_INITIAL = {
  bomb: 3,
  wild: 2,
  freeze: 2,
};

export const DAILY_SEED = 20260601;
export const DAILY_TARGET = 1000;
export const DAILY_REWARDS = { bomb: 3, wild: 2, freeze: 1 };

export const BUILDINGS = [
  { name: 'Tent',       icon: '⛺', req: 0 },
  { name: 'Market',     icon: '🏪', req: 150 },
  { name: 'Library',    icon: '📚', req: 300 },
  { name: 'School',     icon: '🏫', req: 500 },
  { name: 'Park',       icon: '🌳', req: 750 },
  { name: 'Hospital',   icon: '🏥', req: 1000 },
  { name: 'Stadium',    icon: '🏟️', req: 1500 },
  { name: 'Tower',      icon: '🏙️', req: 2500 },
  { name: 'Castle',     icon: '🏰', req: 4000 },
];

export const ACHIEVEMENTS = [
  { id: 'first_merge',  name: 'First Merge',    desc: 'Merge tiles for the first time',     field: 'merges',    req: 1,    pts: 50  },
  { id: 'combo3',       name: 'Triple Combo',   desc: 'Reach a 3× combo',                   field: 'maxCombo',  req: 3,    pts: 100 },
  { id: 'combo5',       name: 'Combo King',     desc: 'Reach a 5× combo',                   field: 'maxCombo',  req: 5,    pts: 400 },
  { id: 'score500',     name: 'High Flyer',     desc: 'Score 500 pts in one game',           field: 'topScore',  req: 500,  pts: 150 },
  { id: 'score2k',      name: 'Two Thousand',   desc: 'Score 2,000 pts in one game',         field: 'topScore',  req: 2000, pts: 300 },
  { id: 'score5k',      name: 'Five Thousand',  desc: 'Score 5,000 pts in one game',         field: 'topScore',  req: 5000, pts: 500 },
  { id: 'merges20',     name: 'Merge Machine',  desc: 'Merge 20 times total',                field: 'merges',    req: 20,   pts: 200 },
  { id: 'level5',       name: 'Level 5',        desc: 'Reach level 5 in one game',           field: 'maxLevel',  req: 5,    pts: 250 },
  { id: 'daily1',       name: 'Daily Grind',    desc: 'Complete 1 daily challenge',          field: 'dailyCount',req: 1,    pts: 100 },
  { id: 'games10',      name: 'Veteran',        desc: 'Play 10 games',                       field: 'games',     req: 10,   pts: 300 },
];

export const LEADERBOARD_RIVALS = [
  { name: 'Arjun S.',  score: 4820 },
  { name: 'Priya M.',  score: 3940 },
  { name: 'Rahul K.',  score: 3210 },
  { name: 'Meera P.',  score: 1840 },
  { name: 'Dev R.',    score: 1120 },
  { name: 'Sneha T.',  score: 890  },
];
