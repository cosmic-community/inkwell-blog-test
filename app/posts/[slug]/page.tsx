// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import ReactMarkdown from 'react-markdown'
import { getPostBySlug, getAllPosts } from '@/lib/cosmic'
import CategoryBadge from '@/components/CategoryBadge'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return { title: 'Post Not Found' }
  }

  return {
    title: post.title,
    description: post.metadata?.content
      ? post.metadata.content.replace(/[#*_\[\]()>`-]/g, '').substring(0, 160)
      : undefined,
    openGraph: post.metadata?.featured_image
      ? { images: [{ url: `${post.metadata.featured_image.imgix_url}?w=1200&h=630&fit=crop&auto=format` }] }
      : undefined,
  }
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const featuredImage = post.metadata?.featured_image
  const author = post.metadata?.author
  const category = post.metadata?.category

  const formattedDate = post.created_at
    ? new Date(post.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  return (
    <article>
      {/* Hero Image */}
      {featuredImage && (
        <div className="w-full aspect-[21/9] max-h-[480px] overflow-hidden">
          <img
            src={`${featuredImage.imgix_url}?w=2400&h=1028&fit=crop&auto=format,compress`}
            alt={post.title}
            width={1200}
            height={514}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="container-blog py-10 sm:py-14">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-accent transition-colors mb-8"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to all posts
        </Link>

        {/* Post Header */}
        <header className="max-w-3xl">
          {category && (
            <div className="mb-4">
              <CategoryBadge slug={category.slug} name={category.metadata?.name || category.title} size="md" />
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink-950 leading-tight tracking-tight">
            {post.title}
          </h1>

          {/* Author & Date */}
          <div className="mt-6 flex items-center gap-4">
            {author?.metadata?.photo && (
              <img
                src={`${author.metadata.photo.imgix_url}?w=112&h=112&fit=crop&auto=format,compress`}
                alt={author.metadata?.name || author.title}
                width={56}
                height={56}
                className="w-12 h-12 rounded-full object-cover"
              />
            )}
            <div>
              {author && (
                <Link
                  href={`/authors/${author.slug}`}
                  className="text-base font-semibold text-ink-800 hover:text-accent transition-colors"
                >
                  {author.metadata?.name || author.title}
                </Link>
              )}
              {formattedDate && (
                <p className="text-sm text-ink-400">{formattedDate}</p>
              )}
            </div>
          </div>
        </header>

        {/* Divider */}
        <hr className="my-8 border-ink-200" />

        {/* Content */}
        <div className="prose prose-lg prose-stone max-w-3xl prose-headings:font-bold prose-headings:text-ink-950 prose-p:text-ink-600 prose-p:leading-relaxed prose-a:text-accent prose-a:no-underline hover:prose-a:underline prose-strong:text-ink-800 prose-li:text-ink-600">
          <ReactMarkdown>{post.metadata?.content || ''}</ReactMarkdown>
        </div>

        {/* Author Bio */}
        {author && (
          <div className="mt-14 pt-8 border-t border-ink-200">
            <Link
              href={`/authors/${author.slug}`}
              className="group flex items-start gap-4 p-6 rounded-xl bg-white border border-ink-100 hover:shadow-md transition-shadow duration-300"
            >
              {author.metadata?.photo && (
                <img
                  src={`${author.metadata.photo.imgix_url}?w=128&h=128&fit=crop&auto=format,compress`}
                  alt={author.metadata?.name || author.title}
                  width={64}
                  height={64}
                  className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                />
              )}
              <div>
                <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider">Written by</p>
                <p className="text-lg font-bold text-ink-950 group-hover:text-accent transition-colors">
                  {author.metadata?.name || author.title}
                </p>
                {author.metadata?.bio && (
                  <p className="mt-1 text-sm text-ink-500 leading-relaxed">
                    {author.metadata.bio}
                  </p>
                )}
              </div>
            </Link>
          </div>
        )}
      </div>
    </article>
  )
}