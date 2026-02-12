import Link from 'next/link'
import { PostObject } from '@/types'
import CategoryBadge from '@/components/CategoryBadge'

interface PostCardProps {
  post: PostObject
  featured?: boolean
}

export default function PostCard({ post, featured = false }: PostCardProps) {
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

  if (featured) {
    return (
      <article className="group relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 border border-ink-100">
        <Link href={`/posts/${post.slug}`} className="block">
          {featuredImage && (
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={`${featuredImage.imgix_url}?w=1200&h=675&fit=crop&auto=format,compress`}
                alt={post.title}
                width={600}
                height={338}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          )}
          <div className="p-6 sm:p-8">
            {category && (
              <div className="mb-3">
                <CategoryBadge slug={category.slug} name={category.metadata?.name || category.title} />
              </div>
            )}
            <h2 className="text-2xl sm:text-3xl font-bold text-ink-950 leading-tight group-hover:text-accent transition-colors duration-200">
              {post.title}
            </h2>
            {post.metadata?.content && (
              <p className="mt-3 text-ink-500 line-clamp-2 leading-relaxed">
                {post.metadata.content.replace(/[#*_\[\]()>`-]/g, '').substring(0, 180)}...
              </p>
            )}
            <div className="mt-5 flex items-center gap-3">
              {author?.metadata?.photo && (
                <img
                  src={`${author.metadata.photo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                  alt={author.metadata?.name || author.title}
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full object-cover"
                />
              )}
              <div>
                {author && (
                  <p className="text-sm font-medium text-ink-800">
                    {author.metadata?.name || author.title}
                  </p>
                )}
                {formattedDate && (
                  <p className="text-xs text-ink-400">{formattedDate}</p>
                )}
              </div>
            </div>
          </div>
        </Link>
      </article>
    )
  }

  return (
    <article className="group rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow duration-300 border border-ink-100 overflow-hidden">
      <Link href={`/posts/${post.slug}`} className="block">
        {featuredImage && (
          <div className="aspect-[16/10] overflow-hidden">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
              alt={post.title}
              width={400}
              height={250}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
        <div className="p-5">
          {category && (
            <div className="mb-2">
              <CategoryBadge slug={category.slug} name={category.metadata?.name || category.title} />
            </div>
          )}
          <h3 className="text-lg font-bold text-ink-950 leading-snug group-hover:text-accent transition-colors duration-200">
            {post.title}
          </h3>
          <div className="mt-4 flex items-center gap-2.5">
            {author?.metadata?.photo && (
              <img
                src={`${author.metadata.photo.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                alt={author.metadata?.name || author.title}
                width={32}
                height={32}
                className="w-8 h-8 rounded-full object-cover"
              />
            )}
            <div className="flex items-center gap-1.5 text-xs text-ink-400">
              {author && (
                <span className="font-medium text-ink-600">
                  {author.metadata?.name || author.title}
                </span>
              )}
              {author && formattedDate && <span>·</span>}
              {formattedDate && <span>{formattedDate}</span>}
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}