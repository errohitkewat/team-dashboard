import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-[#121212] px-6 text-center">
      <svg viewBox="0 0 320 200" aria-hidden="true" className="group w-full max-w-sm">
        <g transform="rotate(-18 160 100)" fill="none" strokeLinecap="round">
          <path
            d="M128 70H80a30 30 0 0 0 0 60h48"
            strokeWidth="16"
            className="stroke-neutral-300 transition-transform duration-500 group-hover:-translate-x-2 motion-reduce:transition-none"
          />
          <path
            d="M192 70h48a30 30 0 0 1 0 60h-48"
            strokeWidth="16"
            className="stroke-neutral-500 transition-transform duration-500 group-hover:translate-x-2 motion-reduce:transition-none"
          />
          <path
            d="M160 72V50M148 80l-10-16M172 120l10 16M160 128v22"
            strokeWidth="4"
            className="stroke-indigo-400"
          />
        </g>
      </svg>

      <p className="mt-12 text-sm text-neutral-500">404</p>
      <h1 className="mt-1 text-4xl font-semibold tracking-tight text-neutral-100 sm:text-5xl">
        This link is broken.
      </h1>
      <p className="mt-4 text-neutral-500">We couldn’t find the page you were looking for.</p>
      <Link
        to="/"
        className="mt-8 border-b border-neutral-700 pb-1 text-neutral-200 hover:border-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
      >
        Back home
      </Link>
    </main>
  )
}