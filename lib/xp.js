export const XP_LESSON = 10;
export const XP_QUIZ_POINT = 5;

export function levelInfo(xp) {
  return {
    level: Math.floor(xp / 100) + 1,
    inLevel: xp % 100,
  };
}