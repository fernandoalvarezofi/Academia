export const tones = [
  { text: 'text-tone-teal', bg: 'bg-tone-teal/15', ring: 'hover:ring-tone-teal/60', glow: 'from-tone-teal/35' },
  { text: 'text-tone-indigo', bg: 'bg-tone-indigo/15', ring: 'hover:ring-tone-indigo/60', glow: 'from-tone-indigo/35' },
  { text: 'text-tone-amber', bg: 'bg-tone-amber/15', ring: 'hover:ring-tone-amber/60', glow: 'from-tone-amber/35' },
  { text: 'text-tone-rose', bg: 'bg-tone-rose/15', ring: 'hover:ring-tone-rose/60', glow: 'from-tone-rose/35' },
  { text: 'text-tone-sky', bg: 'bg-tone-sky/15', ring: 'hover:ring-tone-sky/60', glow: 'from-tone-sky/35' },
  { text: 'text-tone-lime', bg: 'bg-tone-lime/15', ring: 'hover:ring-tone-lime/60', glow: 'from-tone-lime/35' },
] as const

export type Tone = (typeof tones)[number]

export function toneAt(index: number): Tone {
  return tones[index % tones.length] ?? tones[0]
}
