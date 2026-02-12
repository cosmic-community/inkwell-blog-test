// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getAuthorBySlug, getPostsByAuthor } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    return { title: 'Author Not Found' }
  }

  return {
    title: author.metadata?.name || author.title,
    description: author.metadata?.bio || `Posts by ${author.title}`,
  }
}

export default async function AuthorPage({ params }: PageProps) {
  const { slug } = await params
  const author = await getAuthorBySlug(slug)

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id)
  const photo = author.metadata?.photo

  return (
    <div className="container-blog py-12 sm:py-16">
      {/* Back link */}
      <Link
        href="/authors"
        className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-accent transition-colors mb-8"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        All authors
      </Link>

      {/* Author Profile */}
      <div className="flex flex-col sm:flex-row items-start gap-6 mb-12">
        {photo && (
          <img
            src={`${photo.imgix_url}?w=256&h=256&fit=crop&auto=format,compress`}
            alt={author.metadata?.name || author.title}
            width={128}
            height={128}
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover flex-shrink-0"
          />
        )}
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
            {author.metadata?.name || author.title}
          </h1>
          {author.metadata?.bio && (
            <p className="mt-3 text-lg text-ink-500 leading-relaxed max-w-xl">
              {author.metadata.bio}
            </p>
          )}
          {author.metadata?.social_link && (
            <a
              href={author.metadata.social_link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-dark transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Follow on X
            </a>
          )}
        </div>
      </div>

      {/* Author's Posts */}
      <div>
        <h2 className="text-xl font-bold text-ink-800 mb-6">
          Articles by {author.metadata?.name || author.title}
        </h2>
        {posts.length === 0 ? (
          <p className="text-ink-400">No posts by this author yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}