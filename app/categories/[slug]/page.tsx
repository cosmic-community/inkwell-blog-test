// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getCategoryBySlug, getPostsByCategory } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    return { title: 'Category Not Found' }
  }

  return {
    title: category.metadata?.name || category.title,
    description: category.metadata?.description || `Browse posts in ${category.title}`,
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params
  const category = await getCategoryBySlug(slug)

  if (!category) {
    notFound()
  }

  const posts = await getPostsByCategory(category.id)

  return (
    <div className="container-blog py-12 sm:py-16">
      {/* Back link */}
      <Link
        href="/categories"
        className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-accent transition-colors mb-8"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        All categories
      </Link>

      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
          {category.metadata?.name || category.title}
        </h1>
        {category.metadata?.description && (
          <p className="mt-3 text-lg text-ink-500">
            {category.metadata.description}
          </p>
        )}
      </div>

      {posts.length === 0 ? (
        <p className="text-ink-400">No posts found in this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  )
}