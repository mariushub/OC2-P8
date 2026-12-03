// Shown while the page waits for the API (wraps the page in <Suspense>)
export default function Loading() {
  return (
    <p role="status" className="p-8">
      Chargement…
    </p>
  );
}
