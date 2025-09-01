// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Link from 'next/link'
import { getPostBySlug } from '@/lib/cosmic'
import { formatDate, getReadingTime } from '@/lib/utils'
import { Post } from '@/types'
import AuthorCard from '@/components/AuthorCard'
import CategoryBadge from '@/components/CategoryBadge'
import MarkdownRenderer from '@/components/MarkdownRenderer'

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug) as Post | null

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: post.title,
    description: post.metadata.excerpt || `Read ${post.title} on our blog`,
    openGraph: {
      title: post.title,
      description: post.metadata.excerpt || `Read ${post.title} on our blog`,
      images: post.metadata.featured_image ? [post.metadata.featured_image.imgix_url] : [],
    },
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug) as Post | null

  if (!post) {
    notFound()
  }

  const readingTime = getReadingTime(post.metadata.content)
  const publishDate = formatDate(post.metadata.publication_date)

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
            <Link href="/#articles" className="hover:text-gray-700">
              Articles
            </Link>
          </li>
          <li>/</li>
          <li className="text-gray-900 font-medium truncate max-w-xs">
            {post.title}
          </li>
        </ol>
      </nav>

      {/* Article Header */}
      <header className="mb-8">
        <div className="mb-4">
          {post.metadata.categories && post.metadata.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.metadata.categories.map((category) => (
                <CategoryBadge key={category.id} category={category} />
              ))}
            </div>
          )}
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          {post.title}
        </h1>
        
        {post.metadata.excerpt && (
          <p className="text-xl text-gray-600 mb-6 leading-relaxed">
            {post.metadata.excerpt}
          </p>
        )}

        <div className="flex items-center justify-between border-t border-b border-gray-200 py-4">
          <div className="flex items-center space-x-4">
            {post.metadata.author?.metadata?.profile_picture && (
              <img
                src={`${post.metadata.author.metadata.profile_picture.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                alt={post.metadata.author.title}
                width={40}
                height={40}
                className="rounded-full"
              />
            )}
            <div>
              <Link
                href={`/authors/${post.metadata.author.slug}`}
                className="font-semibold text-gray-900 hover:text-blue-600"
              >
                {post.metadata.author.title}
              </Link>
              <div className="text-sm text-gray-500">
                {publishDate} · {readingTime} min read
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {post.metadata.featured_image && (
        <div className="mb-8">
          <img
            src={`${post.metadata.featured_image.imgix_url}?w=1200&h=600&fit=crop&auto=format,compress`}
            alt={post.title}
            width={800}
            height={400}
            className="w-full h-64 md:h-80 object-cover rounded-lg"
          />
        </div>
      )}

      {/* Article Content */}
      <div className="prose-custom mb-12">
        <MarkdownRenderer content={post.metadata.content} />
      </div>

      {/* Author Bio */}
      {post.metadata.author && (
        <div className="border-t border-gray-200 pt-8 mb-8">
          <AuthorCard author={post.metadata.author} />
        </div>
      )}

      {/* Back to Articles */}
      <div className="text-center">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back to all articles
        </Link>
      </div>
    </article>
  )
}