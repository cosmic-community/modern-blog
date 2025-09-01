import { getPosts, getFeaturedPosts, getCategories } from '@/lib/cosmic'
import { Post, Category } from '@/types'
import PostCard from '@/components/PostCard'
import FeaturedPost from '@/components/FeaturedPost'
import CategoryFilter from '@/components/CategoryFilter'

export default async function HomePage() {
  const [posts, featuredPosts, categories] = await Promise.all([
    getPosts(),
    getFeaturedPosts(),
    getCategories()
  ])

  const regularPosts = posts.filter((post: Post) => !post.metadata.featured)
  const mainFeaturedPost = featuredPosts[0] as Post | undefined

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section with Featured Post */}
      {mainFeaturedPost && (
        <section className="mb-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Welcome to Our Blog
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover insights on technology, travel adventures, and lifestyle tips from our expert writers.
            </p>
          </div>
          <FeaturedPost post={mainFeaturedPost} />
        </section>
      )}

      {/* Category Filter */}
      <section className="mb-8">
        <CategoryFilter categories={categories} />
      </section>

      {/* Recent Posts */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Latest Articles</h2>
        </div>
        
        {regularPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post: Post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">No posts found</h3>
            <p className="text-gray-600">Check back later for new content!</p>
          </div>
        )}
      </section>

      {/* Other Featured Posts */}
      {featuredPosts.length > 1 && (
        <section className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredPosts.slice(1, 3).map((post: Post) => (
              <PostCard key={post.id} post={post} featured />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

export const revalidate = 60 // Revalidate every minute