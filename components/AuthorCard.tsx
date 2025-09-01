import Link from 'next/link'
import { Author } from '@/types'
import SocialLinks from '@/components/SocialLinks'

interface AuthorCardProps {
  author: Author
}

export default function AuthorCard({ author }: AuthorCardProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <div className="flex items-start space-x-4">
        {author.metadata.profile_picture && (
          <img
            src={`${author.metadata.profile_picture.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
            alt={author.title}
            width={80}
            height={80}
            className="rounded-full flex-shrink-0"
          />
        )}
        
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            <Link href={`/authors/${author.slug}`} className="hover:text-blue-600 transition-colors">
              {author.title}
            </Link>
          </h3>
          
          {author.metadata.bio && (
            <p className="text-gray-600 mb-4 leading-relaxed">
              {author.metadata.bio}
            </p>
          )}
          
          <div className="flex items-center justify-between">
            <SocialLinks author={author} />
            <Link
              href={`/authors/${author.slug}`}
              className="text-blue-600 hover:text-blue-800 font-medium text-sm"
            >
              View Profile →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}