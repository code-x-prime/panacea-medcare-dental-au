/** Click-to-play only: no autoplay, nothing downloads until requested. */
export function Video({ src, poster, label }: { src: string; poster: string; label: string }) {
  return (
    <details className="mt-6">
      <summary className="btn-secondary">{label}</summary>
      <video className="mt-3 w-full max-w-2xl rounded-xl" controls muted playsInline preload="none" poster={poster}>
        <source src={src} type="video/mp4" />
      </video>
    </details>
  );
}
