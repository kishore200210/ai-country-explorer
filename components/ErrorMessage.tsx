interface ErrorMessageProps {
  message: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="mx-auto flex w-full max-w-xl flex-col items-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-6 py-8 text-center shadow-sm"
    >
      <span className="text-2xl" aria-hidden="true">
        ⚠️
      </span>
      <p className="text-sm font-medium text-red-700 sm:text-base">
        {message}
      </p>
    </div>
  );
}