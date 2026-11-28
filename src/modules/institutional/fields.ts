export type ContentField =
  | { kind: 'text'; name: string; label: string; required?: boolean; maxLength: number; hint?: string; defaultValue?: string; inputMode?: 'numeric' | 'url' }
  | { kind: 'textarea'; name: string; label: string; required?: boolean; maxLength: number; rows: number; hint?: string; defaultValue?: string }
  | { kind: 'date'; name: string; label: string; defaultValue?: string }
  | { kind: 'select'; name: string; label: string; options: { value: string; label: string }[]; defaultValue?: string }
  | { kind: 'checkbox'; name: string; label: string; hint?: string; defaultChecked?: boolean }
  | { kind: 'image'; name: string; label: string; folder: string; altName?: string; defaultPath?: string | null; defaultAlt?: string | null; previewUrl?: string | null }
