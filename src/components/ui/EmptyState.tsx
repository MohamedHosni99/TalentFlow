interface EmptyStateProps { onClear: () => void; }

export function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-20 px-6 text-center">
      <div className="text-5xl">🔍</div>
      <div>
        <p className="font-semibold text-lg text-txt mb-1.5">No candidates found</p>
        <p className="text-txt-2 text-sm">Try adjusting your filters or search terms.</p>
      </div>
      <button onClick={onClear} className="btn-outline">Clear all filters</button>
    </div>
  );
}
