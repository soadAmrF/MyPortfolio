/* The one icon the site uses: a thin arrow. RTL flips it with scale-x. */
export function Arrow({ className = '' }) {
  return (
    <svg
      className={`h-2 w-[22px] flex-none rtl:scale-x-[-1] ${className}`}
      viewBox="0 0 22 8"
      fill="none"
      aria-hidden="true"
    >
      <path d="M0 4h20M16 1l4 3-4 3" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
