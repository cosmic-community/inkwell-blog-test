import Link from 'next/link'

interface CategoryBadgeProps {
  slug: string
  name: string
  size?: 'sm' | 'md'
}

export default function CategoryBadge({ slug, name, size = 'sm' }: CategoryBadgeProps) {
  const sizeClasses = size === 'sm'
    ? 'px-2.5 py-0.5 text-xs'
    : 'px-3 py-1 text-sm'

  return (
    <Link
      href={`/categories/${slug}`}
      className={`${sizeClasses} inline-block font-medium rounded-full bg-accent/10 text-accent hover:bg-accent/20 transition-colors duration-200`}
    >
      {name}
    </Link>
  )
}