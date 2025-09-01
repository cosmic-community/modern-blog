import Link from 'next/link'
import { Post } from '@/types'
import { formatDate, generateExcerpt } from '@/lib/utils'
import CategoryBadge from '@/components/CategoryBadge'

interface FeaturedPostProps {
  post: Post
}

export default function FeaturedPost({ post }: FeaturedPostProps) {
  const publishDate = formatDate(post.metadata.publication_date)
  const excerpt = post.metadata.excerpt || generateExcerpt(post.metadata.content, 200)

  return (
    <article className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl overflow-hidden shadow-lg">
      <div className="lg:flex">
        {/* Content */}
        <div className="lg:w-1/2 p-8 lg:p-12">
          <div className="mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              Featured
            </span>
          </div>

          {/* Categories */}
          {post.metadata.categories && post.metadata.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.metadata.categories.slice(0, 2).map((category) => (
                <CategoryBadge key={category.id} category={category} />
              ))}
            </div>
          )}

          {/* Title */}
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
            <Link href={`/posts/${post.slug}`} className="hover:text-blue-600 transition-colors">
              {post.title}
            </Link>
          </h2>

          {/* Excerpt */}
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            {excerpt}
          </p>

          {/* Meta */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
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
                  className="font-medium text-gray-900 hover:text-blue-600"
                >
                  {post.metadata.author.title}
                </Link>
                <div className="text-sm text-gray-500">
                  {publishDate}
                </div>
              </div>
            </div>

            <Link
              href={`/posts/${post.slug}`}
              className="btn-primary"
            >
              Read More
            </Link>
          </div>
        </div>

        {/* Featured Image */}
        {post.metadata.featured_image && (
          <div className="lg:w-1/2">
            <Link href={`/posts/${post.slug}`}>
              <img
                src={`${post.metadata.featured_image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                alt={post.title}
                width={600}
                height={400}
                className="w-full h-64 lg:h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </Link>
          </div>
        )}
      </div>
    </article>
  )
}