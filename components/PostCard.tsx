import Link from 'next/link'
import { Post } from '@/types'
import { formatDate, generateExcerpt } from '@/lib/utils'
import CategoryBadge from '@/components/CategoryBadge'

interface PostCardProps {
  post: Post
  featured?: boolean
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const publishDate = formatDate(post.metadata.publication_date)
  const excerpt = post.metadata.excerpt || generateExcerpt(post.metadata.content, 120)

  return (
    <article className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow ${featured ? 'ring-2 ring-blue-500' : ''}`}>
      {/* Featured Image */}
      {post.metadata.featured_image && (
        <Link href={`/posts/${post.slug}`}>
          <div className="aspect-video overflow-hidden">
            <img
              src={`${post.metadata.featured_image.imgix_url}?w=600&h=400&fit=crop&auto=format,compress`}
              alt={post.title}
              width={400}
              height={250}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>
      )}

      <div className="p-6">
        {/* Categories */}
        {post.metadata.categories && post.metadata.categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {post.metadata.categories.slice(0, 2).map((category) => (
              <CategoryBadge key={category.id} category={category} />
            ))}
          </div>
        )}

        {/* Featured Badge */}
        {featured && (
          <div className="mb-3">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              Featured
            </span>
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          <Link href={`/posts/${post.slug}`} className="hover:text-blue-600 transition-colors">
            {post.title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className="text-gray-600 mb-4 line-clamp-3">
          {excerpt}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-2">
            {post.metadata.author?.metadata?.profile_picture && (
              <img
                src={`${post.metadata.author.metadata.profile_picture.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                alt={post.metadata.author.title}
                width={24}
                height={24}
                className="rounded-full"
              />
            )}
            <Link
              href={`/authors/${post.metadata.author.slug}`}
              className="font-medium text-gray-700 hover:text-blue-600"
            >
              {post.metadata.author.title}
            </Link>
          </div>
          <time dateTime={post.metadata.publication_date}>
            {publishDate}
          </time>
        </div>
      </div>
    </article>
  )
}