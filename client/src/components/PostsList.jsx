import PostRow from './PostRow';

export default function PostsList({ posts, title = 'Hot Posts' }) {
  return (
    <div className="hard-border hard-shadow rounded-2xl bg-white overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b-2 border-ink">
        <h2 className="font-extrabold uppercase tracking-wide">{title}</h2>
        <span className="flex items-center justify-center h-9 min-w-9 px-2 rounded-full bg-cream border-2 border-ink font-extrabold">
          {posts.length}
        </span>
      </div>

      {posts.length === 0 ? (
        <p className="px-6 py-10 text-center font-bold text-ink/50">No posts match this filter.</p>
      ) : (
        <div>
          {posts.map((post, i) => (
            <PostRow key={post.id} post={post} index={i} isLast={i === posts.length - 1} />
          ))}
        </div>
      )}
    </div>
  );
}
