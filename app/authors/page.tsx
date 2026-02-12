import type { Metadata } from 'next'
import { getAllAuthors } from '@/lib/cosmic'
import AuthorCard from '@/components/AuthorCard'

export const metadata: Metadata = {
  title: 'Authors',
  description: 'Meet our talented writers and contributors.',
}

export default async function AuthorsPage() {
  const authors = await getAllAuthors()

  return (
    <div className="container-blog py-12 sm:py-16">
      <div className="max-w-2xl mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-ink-950 tracking-tight">
          Authors
        </h1>
        <p className="mt-3 text-lg text-ink-500">
          Meet the people behind the stories.
        </p>
      </div>

      {authors.length === 0 ? (
        <p className="text-ink-400">No authors found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {authors.map((author) => (
            <AuthorCard key={author.id} author={author} />
          ))}
        </div>
      )}
    </div>
  )
}