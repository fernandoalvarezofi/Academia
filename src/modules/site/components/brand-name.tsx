import { institution } from '../content'

export function BrandName() {
  return (
    <span className="inline-flex items-center gap-2">
      <i
        aria-hidden="true"
        className="inline-block h-[1.5em] w-[2.22em] shrink-0 bg-current [mask:url(/brand/logo-mark.png)_center/contain_no-repeat]"
      />
      <span>
        {institution.name}
        <b className="font-bold text-fg-accent">.</b>
      </span>
    </span>
  )
}
