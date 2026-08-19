export default function ErrorState({ message, onRetry }) {
  return (
    <div className="hard-border hard-shadow rounded-2xl bg-salmon p-10 text-center">
      <p className="text-4xl mb-2">😬</p>
      <p className="text-xl font-extrabold mb-1">Couldn't check that vibe</p>
      <p className="font-medium mb-6">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="tactile hard-border hard-shadow-sm rounded-[28px] bg-white px-6 py-3 font-extrabold"
      >
        Try again
      </button>
    </div>
  );
}
