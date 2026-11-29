export const PROGRAM_SEARCH_MAX_LENGTH = 80

export function normalizeSearch(value: string | undefined): string | undefined {
  const text = value?.replace(/\s+/g, ' ').trim().slice(0, PROGRAM_SEARCH_MAX_LENGTH)
  return text ? text : undefined
}

export function likePattern(text: string): string {
  return `%${text.replace(/[\\%_]/g, (char) => `\\${char}`)}%`
}
