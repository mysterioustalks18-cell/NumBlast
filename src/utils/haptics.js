import { Platform } from 'react-native';

// Silent on web, real haptics on native
const isNative = Platform.OS === 'ios' || Platform.OS === 'android';

async function getHaptics() {
  if (!isNative) return null;
  try {
    return await import('expo-haptics');
  } catch {
    return null;
  }
}

export async function impactLight() {
  const H = await getHaptics();
  if (H) H.impactAsync(H.ImpactFeedbackStyle.Light);
}
export async function impactMedium() {
  const H = await getHaptics();
  if (H) H.impactAsync(H.ImpactFeedbackStyle.Medium);
}
export async function impactHeavy() {
  const H = await getHaptics();
  if (H) H.impactAsync(H.ImpactFeedbackStyle.Heavy);
}
export async function notificationSuccess() {
  const H = await getHaptics();
  if (H) H.notificationAsync(H.NotificationFeedbackType.Success);
}
export async function notificationError() {
  const H = await getHaptics();
  if (H) H.notificationAsync(H.NotificationFeedbackType.Error);
}
export async function selection() {
  const H = await getHaptics();
  if (H) H.selectionAsync();
}
