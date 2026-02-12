import Link from 'next/link'
import { AuthorObject } from '@/types'

interface AuthorCardProps {
  author: AuthorObject
}

export default function AuthorCard({ author }: AuthorCardProps) {
  const photo = author.metadata?.photo
  const bio = author.metadata?.bio
  const socialLink = author.metadata?.social_link

  return (
    <Link
      href={`/authors/${author.slug}`}
      className="group block rounded-xl bg-white border border-ink-100 p-6 hover:shadow-md transition-shadow duration-300"
    >
      <div className="flex items-start gap-4">
        {photo && (
          <img
            src={`${photo.imgix_url}?w=160&h=160&fit=crop&auto=format,compress`}
            alt={author.metadata?.name || author.title}
            width={80}
            height={80}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover flex-shrink-0"
          />
        )}
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-ink-950 group-hover:text-accent transition-colors duration-200">
            {author.metadata?.name || author.title}
          </h3>
          {bio && (
            <p className="mt-1.5 text-sm text-ink-500 line-clamp-2 leading-relaxed">
              {bio}
            </p>
          )}
          {socialLink && (
            <p className="mt-2 text-xs text-accent font-medium">
              View profile →
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}