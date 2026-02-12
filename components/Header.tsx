import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-ink-200 bg-white/80 backdrop-blur-md sticky top-0 z-40">
      <div className="container-blog">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl sm:text-3xl font-bold tracking-tight text-ink-950 group-hover:text-accent transition-colors duration-200">
              Inkwell
            </span>
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/"
              className="px-3 py-2 text-sm font-medium text-ink-600 hover:text-ink-950 hover:bg-ink-100 rounded-lg transition-all duration-200"
            >
              Home
            </Link>
            <Link
              href="/categories"
              className="px-3 py-2 text-sm font-medium text-ink-600 hover:text-ink-950 hover:bg-ink-100 rounded-lg transition-all duration-200"
            >
              Categories
            </Link>
            <Link
              href="/authors"
              className="px-3 py-2 text-sm font-medium text-ink-600 hover:text-ink-950 hover:bg-ink-100 rounded-lg transition-all duration-200"
            >
              Authors
            </Link>
            {/* Changed: Added Contact navigation link */}
            <Link
              href="/contact"
              className="px-3 py-2 text-sm font-medium text-ink-600 hover:text-ink-950 hover:bg-ink-100 rounded-lg transition-all duration-200"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}