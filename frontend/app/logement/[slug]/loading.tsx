/**
 * Skeleton of the property page, shown while the property is loaded from the API.
 * Same layout as the page so nothing jumps when the content arrives.
 */
export default function Loading() {
  return (
    <div role="status" className="mx-auto flex max-w-[971px] flex-col gap-6 lg:pt-[62px]">
      <p className="sr-only">Chargement du logement…</p>

      <div aria-hidden="true" className="flex flex-col gap-6 motion-safe:animate-pulse">
        <div className="h-9 w-[189px] rounded-[10px] bg-grey-light" />

        <div className="grid gap-[10px] lg:grid-cols-[616px_345px] lg:items-start lg:gap-y-6">
          <div className="h-[541px] rounded-[10px] bg-grey-light lg:h-[358px]" />
          <div className="h-[480px] rounded-[10px] bg-white" />
          <div className="h-[281px] rounded-[10px] bg-white lg:col-start-2 lg:row-start-1" />
        </div>
      </div>
    </div>
  );
}
