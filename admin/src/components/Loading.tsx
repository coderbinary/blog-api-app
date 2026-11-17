
type LoadingProps = {
  text?: string;
};

export function Loading({ text = "Loading..." }: LoadingProps) {
  return (
    <div
      className="flex items-center justify-center gap-3 py-10"
      role="status"
      aria-live="polite"
    >
      <div className="h-5 w-5 rounded-full border-2 border-gray-300 border-t-gray-800 animate-spin" />

      <span className="text-sm font-medium text-gray-500">
        {text}
      </span>
    </div>
  );
}
