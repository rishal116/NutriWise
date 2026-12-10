interface PostSkeletonProps {
  count?: number;
}

export default function PostSkeleton({
  count = 3,
}: PostSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className="flex animate-pulse gap-3 px-4 py-4 sm:gap-4 sm:px-5"
        >
          <div className="size-10 shrink-0 rounded-full bg-gray-200 sm:size-11" />

          <div className="flex-1 space-y-3">
            <div className="h-4 w-2/5 rounded bg-gray-200" />
            <div className="h-3 w-full rounded bg-gray-100" />
            <div className="h-3 w-3/4 rounded bg-gray-100" />
            <div className="aspect-[16/10] w-full rounded-2xl bg-gray-100" />
          </div>
        </div>
      ))}
    </>
  );
}