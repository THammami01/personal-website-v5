/**
 * The one placeholder mechanism for facts in content files.
 * A value is either real text or `{ placeholder: 'what is missing' }`. The <Fact> and
 * <Placeholder> components render placeholders with a visible label in preview
 * builds and fail the production build.
 */
export interface Placeholder {
  readonly placeholder: string;
}

export type Fact = string | Placeholder;

export const isPlaceholder = (value: unknown): value is Placeholder =>
  typeof value === 'object' && value !== null && 'placeholder' in value;
