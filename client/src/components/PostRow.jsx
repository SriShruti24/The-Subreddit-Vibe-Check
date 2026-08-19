import SentimentBadge from './SentimentBadge';

export default function PostRow({ post, index, isLast }) {
  return (
    <a
      href={post.permalink}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex gap-4 px-6 py-5 hover:bg-cream/60 transition-colors ${
        isLast ? '' : 'border-b-2 border-ink/10'
      }`}
    >
      <span className="shrink-0 font-extrabold text-ink/30 text-lg w-8">
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="min-w-0 flex-1">
        <p className="font-bold leading-snug mb-2 break-words">{post.title}</p>

        <div className="flex flex-wrap items-center gap-3 mb-2">
          <SentimentBadge sentiment={post.sentiment} />
          <span className="font-bold text-sm">↑ {post.score.toLocaleString()}</span>
          <span className="font-bold text-sm">💬 {post.numComments.toLocaleString()}</span>
        </div>

        <p className="text-sm text-ink/50 font-medium">
          u/{post.author} · {post.timeAgo}
        </p>
      </div>
    </a>
  );
}
