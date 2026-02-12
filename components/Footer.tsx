import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-white mt-20">
      <div className="container-blog py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="text-xl font-bold text-ink-950">
              Inkwell
            </Link>
            <p className="mt-3 text-sm text-ink-500 leading-relaxed max-w-xs">
              A modern blog platform powered by Cosmic. Explore articles on technology, design, and lifestyle.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-800 uppercase tracking-wider">Navigate</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/" className="text-sm text-ink-500 hover:text-accent transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-sm text-ink-500 hover:text-accent transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/authors" className="text-sm text-ink-500 hover:text-accent transition-colors">
                  Authors
                </Link>
              </li>
              {/* Changed: Added Contact link to footer navigation */}
              <li>
                <Link href="/contact" className="text-sm text-ink-500 hover:text-accent transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink-800 uppercase tracking-wider">Powered By</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href="https://www.cosmicjs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-500 hover:text-accent transition-colors"
                >
                  Cosmic
                </a>
              </li>
              <li>
                <a
                  href="https://nextjs.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-500 hover:text-accent transition-colors"
                >
                  Next.js
                </a>
              </li>
              <li>
                <a
                  href="https://tailwindcss.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ink-500 hover:text-accent transition-colors"
                >
                  Tailwind CSS
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-ink-100">
          <p className="text-xs text-ink-400 text-center">
            &copy; {new Date().getFullYear()} Inkwell Blog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}