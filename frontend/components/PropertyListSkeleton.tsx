/** Grey placeholder cards shown while the properties are loading. */
export default function PropertyListSkeleton() {
  return (
    <div role="status">
      <p className="sr-only">Chargement des logements…</p>

      <ul
        aria-hidden="true"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <li
            key={index}
            className="flex flex-col overflow-hidden rounded-[10px] bg-white motion-safe:animate-pulse"
          >
            <div className="aspect-[355/376] bg-grey-light" />
            <div className="flex flex-col gap-9 px-6 pt-4 pb-6">
              <div className="flex flex-col gap-2">
                <div className="h-[26px] w-3/4 rounded bg-grey-light" />
                <div className="h-5 w-1/2 rounded bg-grey-light" />
              </div>
              <div className="h-5 w-1/4 rounded bg-grey-light" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
