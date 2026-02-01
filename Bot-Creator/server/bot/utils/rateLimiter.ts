const rateLimits = new Map<string, number>();

export function isRateLimited(userId: string): boolean {
  const now = Date.now();
  const lastAction = rateLimits.get(userId);
  if (lastAction && now - lastAction < 5000) { // 5 seconds
    return true;
  }
  rateLimits.set(userId, now);
  return false;
}
