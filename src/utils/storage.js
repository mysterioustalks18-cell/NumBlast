import AsyncStorage from '@react-native-async-storage/async-storage';
import { POWER_INITIAL } from '../constants/game';

const KEY = 'numblast_v1';

export const DEFAULT_SAVE = {
  best: 0,
  cityPts: 0,
  dailyDone: false,
  dailyDate: null,
  streak: [false, false, false, false, false, false, false],
  stats: {
    merges: 0,
    maxCombo: 0,
    topScore: 0,
    maxLevel: 0,
    dailyCount: 0,
    games: 0,
  },
  powers: { ...POWER_INITIAL },
};

export async function loadSave() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_SAVE };
    const data = JSON.parse(raw);
    // reset daily if new day
    const today = new Date().toDateString();
    if (data.dailyDate !== today) {
      data.dailyDone = false;
      data.dailyDate = today;
    }
    return { ...DEFAULT_SAVE, ...data };
  } catch {
    return { ...DEFAULT_SAVE };
  }
}

export async function writeSave(data) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(data));
  } catch {}
}

export async function clearSave() {
  try {
    await AsyncStorage.removeItem(KEY);
  } catch {}
}
