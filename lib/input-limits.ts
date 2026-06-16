/** Soft input bounds — no rate limiting (personal use). */
const MAX_JD = 20_000;
const MAX_RESUME = 30_000;

export function validateJobDescriptionLength(content: string): void {
  if (content.length > MAX_JD) {
    throw new Error(
      `Job description exceeds ${MAX_JD.toLocaleString()} characters.`
    );
  }
}

export function validateResumeTextLength(text: string): void {
  if (text.length > MAX_RESUME) {
    throw new Error(
      `Resume text exceeds ${MAX_RESUME.toLocaleString()} characters.`
    );
  }
}

export const inputLimits = {
  maxJdCharacters: MAX_JD,
  maxResumeCharacters: MAX_RESUME,
};
