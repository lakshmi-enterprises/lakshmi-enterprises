import { useState } from 'react'
import { ImageIcon } from 'lucide-react'

export default function ImageWithFallback({ src, alt, className = '', ...props }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className={`image-fallback ${className}`} role="img" aria-label={`${alt} — image unavailable`}>
        <ImageIcon />
        <span>Product image unavailable</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
      {...props}
    />
  )
}
