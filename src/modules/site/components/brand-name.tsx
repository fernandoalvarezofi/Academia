import { institution } from '../content'

export function BrandName() {
  return (
    <>
      {institution.name}
      <span className="text-fg-accent">.</span>
    </>
  )
}
