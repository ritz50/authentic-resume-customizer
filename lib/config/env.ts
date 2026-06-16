export function getOpenAIApiKey(): string {
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key || key === "sk-your-key-here") {
    throw new Error("OPENAI_API_KEY is not configured");
  }
  return key;
}

export function isOpenAIConfigured(): boolean {
  const value = process.env.OPENAI_API_KEY?.trim();
  return Boolean(value && value !== "sk-your-key-here");
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}
