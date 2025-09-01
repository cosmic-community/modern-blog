import Link from 'next/link'
import { Category } from '@/types'

interface CategoryBadgeProps {
  category: Category
  large?: boolean
  clickable?: boolean
}

export default function CategoryBadge({ category, large = false, clickable = true }: CategoryBadgeProps) {
  const baseClasses = `category-badge transition-all duration-200 ${
    large 
      ? 'px-6 py-3 text-base hover:scale-105' 
      : 'px-3 py-1 text-sm'
  }`
  
  const colorClasses = `text-white ${clickable ? 'hover:opacity-90' : ''}`
  const backgroundColor = category.metadata?.color || '#6b7280'

  const badge = (
    <span 
      className={`${baseClasses} ${colorClasses}`}
      style={{ backgroundColor }}
    >
      {category.title}
    </span>
  )

  if (!clickable) {
    return badge
  }

  return (
    <Link href={`/categories/${category.slug}`}>
      {badge}
    </Link>
  )
}