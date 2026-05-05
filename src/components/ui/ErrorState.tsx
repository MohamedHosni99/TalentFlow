interface ErrorStateProps { message: string; onRetry: () => void; }

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-20 px-6 text-center">
      <div className="text-5xl">⚡</div>
      <div>
        <p className="font-semibold text-txt mb-1.5">Something went wrong</p>
        <p className="text-txt-2 text-sm">{message}</p>
      </div>
      <button onClick={onRetry} className="btn-primary">Try again</button>
    </div>
  );
}
