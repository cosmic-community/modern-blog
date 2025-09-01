// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Link from 'next/link'
import { getPostsByCategory, getCategories } from '@/lib/cosmic'
import { Post, Category } from '@/types'
import PostCard from '@/components/PostCard'
import CategoryBadge from '@/components/CategoryBadge'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const categories = await getCategories()
  const category = categories.find((cat: Category) => cat.slug === slug)

  if (!category) {
    return {
      title: 'Category Not Found',
    }
  }

  return {
    title: `${category.title} Articles`,
    description: category.metadata.description || `Browse all articles in the ${category.title} category`,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params
  const [posts, categories] = await Promise.all([
    getPostsByCategory(slug),
    getCategories()
  ])

  const category = categories.find((cat: Category) => cat.slug === slug)

  if (!category) {
    notFound()
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex items-center space-x-2 text-sm text-gray-500">
          <li>
            <Link href="/" className="hover:text-gray-700">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <span className="text-gray-900 font-medium">Categories</span>
          </li>
          <li>/</li>
          <li className="text-gray-900 font-medium">
            {category.title}
          </li>
        </ol>
      </nav>

      {/* Category Header */}
      <header className="text-center mb-12">
        <div className="mb-4">
          <CategoryBadge category={category} />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {category.title}
        </h1>
        {category.metadata.description && (
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {category.metadata.description}
          </p>
        )}
        <div className="mt-6 text-sm text-gray-500">
          {posts.length} {posts.length === 1 ? 'article' : 'articles'}
        </div>
      </header>

      {/* Posts Grid */}
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post: Post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No articles found in this category
          </h3>
          <p className="text-gray-600 mb-6">
            Check back later for new content in {category.title}!
          </p>
          <Link
            href="/"
            className="btn-primary"
          >
            Browse All Articles
          </Link>
        </div>
      )}

      {/* Back to Home */}
      <div className="text-center mt-12">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back to all articles
        </Link>
      </div>
    </div>
  )
}