export default function FallbackNotice({ message }) {
  return (
    <div className="hard-border hard-shadow-sm rounded-2xl bg-teal px-6 py-4 flex items-start gap-3">
      <span className="text-xl leading-none" aria-hidden="true">
        ℹ️
      </span>
      <p className="font-semibold text-sm leading-relaxed">{message}</p>
    </div>
  );
}
