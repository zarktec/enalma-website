export default function Photo({ src, alt = '', className = '', eager }: { src?: string; alt?: string; className?: string; eager?: boolean }) {
  return <div className={`photo ${className}`}>{src && <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />}</div>;
}
