import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllCategories } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Categories',
  description: 'Browse blog posts by category.',
}

const categoryEmojis: Record<string, string> = {
  technology: '💻',
  design: '🎨',
  lifestyle: '🌿',
}

export default async function CategoriesPage() {
  const categories = await getAllCategories()

  return (
    <div className="container-blog py-12 sm:py-16">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
          Categories
        </h1>
        <p className="mt-3 text-lg text-ink-500">
          Explore topics that interest you.
        </p>
      </div>

      {categories.length === 0 ? (
        <p className="text-ink-400">No categories found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const emoji = categoryEmojis[category.slug] || '📁'
            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="group block rounded-xl bg-white border border-ink-100 p-6 hover:shadow-md hover:border-accent/30 transition-all duration-300"
              >
                <span className="text-3xl">{emoji}</span>
                <h2 className="mt-3 text-xl font-bold text-ink-950 group-hover:text-accent transition-colors">
                  {category.metadata?.name || category.title}
                </h2>
                {category.metadata?.description && (
                  <p className="mt-2 text-sm text-ink-500 leading-relaxed">
                    {category.metadata.description}
                  </p>
                )}
                <span className="mt-4 inline-block text-sm font-medium text-accent">
                  View articles →
                </span>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}