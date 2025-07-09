"use server";

// All DB and Clerk logic removed. These are now stubs.

export const upsertUserProgress = async (courseId: number) => {
  // No-op: DB/auth removed
  return;
};

export const reduceHearts = async (challengeId: number) => {
  // No-op: DB/auth removed
  return { error: null };
};

export const refillHearts = async () => {
  // No-op: DB/auth removed
  return;
};
