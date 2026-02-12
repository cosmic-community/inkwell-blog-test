import { getAllPosts } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'

export default async function HomePage() {
  const posts = await getAllPosts()

  if (!posts || posts.length === 0) {
    return (
      <div className="container-blog py-20 text-center">
        <h1 className="text-4xl font-bold text-ink-950">Inkwell</h1>
        <p className="mt-4 text-ink-500 text-lg">No posts yet. Add some content in your Cosmic dashboard.</p>
      </div>
    )
  }

  const featuredPost = posts[0]
  const remainingPosts = posts.slice(1)

  return (
    <>
      {/* Hero Section */}
      <section className="container-blog pt-12 sm:pt-16 pb-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-ink-950 tracking-tight leading-tight">
            Stories, ideas &<br />
            <span className="text-accent">perspectives.</span>
          </h1>
          <p className="mt-4 text-lg text-ink-500 leading-relaxed">
            Explore articles on technology, design, and lifestyle written by our talented authors.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <section className="container-blog pb-8">
          <PostCard post={featuredPost} featured />
        </section>
      )}

      {/* Remaining Posts */}
      {remainingPosts.length > 0 && (
        <section className="container-blog pb-16">
          <h2 className="text-xl font-bold text-ink-800 mb-6">Latest Articles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {remainingPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}