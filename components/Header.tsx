import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
              ModernBlog
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              href="/#articles"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Articles
            </Link>
            <Link
              href="/categories/technology"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Technology
            </Link>
            <Link
              href="/categories/travel"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Travel
            </Link>
            <Link
              href="/categories/lifestyle"
              className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
            >
              Lifestyle
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-700 hover:text-gray-900">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}