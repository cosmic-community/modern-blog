// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Link from 'next/link'
import { getAuthorBySlug, getPostsByAuthor } from '@/lib/cosmic'
import { Author, Post } from '@/types'
import PostCard from '@/components/PostCard'
import SocialLinks from '@/components/SocialLinks'

interface AuthorPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug) as Author | null

  if (!author) {
    return {
      title: 'Author Not Found',
    }
  }

  return {
    title: `${author.title} - Author`,
    description: author.metadata.bio || `Read articles by ${author.title}`,
  }
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug) as Author | null

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)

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
            <span className="text-gray-900 font-medium">Authors</span>
          </li>
          <li>/</li>
          <li className="text-gray-900 font-medium">
            {author.title}
          </li>
        </ol>
      </nav>

      {/* Author Header */}
      <header className="text-center mb-12">
        {author.metadata.profile_picture && (
          <div className="mb-6">
            <img
              src={`${author.metadata.profile_picture.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
              alt={author.title}
              width={150}
              height={150}
              className="mx-auto rounded-full"
            />
          </div>
        )}
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {author.title}
        </h1>
        
        {author.metadata.bio && (
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            {author.metadata.bio}
          </p>
        )}

        <SocialLinks author={author} />
        
        <div className="mt-6 text-sm text-gray-500">
          {posts.length} {posts.length === 1 ? 'article' : 'articles'} published
        </div>
      </header>

      {/* Author's Posts */}
      <section>
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Articles by {author.title}
        </h2>
        
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: Post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No articles found
            </h3>
            <p className="text-gray-600 mb-6">
              {author.title} hasn't published any articles yet.
            </p>
            <Link
              href="/"
              className="btn-primary"
            >
              Browse All Articles
            </Link>
          </div>
        )}
      </section>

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