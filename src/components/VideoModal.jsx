import { useEffect, useCallback } from 'react'
import styles from './VideoModal.module.css'

/**
 * Parses any YouTube or Vimeo URL into an embeddable iframe src.
 *
 * Supported YouTube formats:
 *   https://www.youtube.com/watch?v=VIDEO_ID
 *   https://youtu.be/VIDEO_ID
 *   https://www.youtube.com/embed/VIDEO_ID
 *
 * Supported Vimeo formats:
 *   https://vimeo.com/VIDEO_ID
 *   https://player.vimeo.com/video/VIDEO_ID
 */
function getEmbedUrl(url) {
  if (!url) return null

  // ── YouTube ──────────────────────────────────────────────
  const ytPatterns = [
    /youtube\.com\/watch\?.*v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
  ]
  for (const pattern of ytPatterns) {
    const match = url.match(pattern)
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0&modestbranding=1`
    }
  }

  // ── Vimeo ────────────────────────────────────────────────
  // Handles: vimeo.com/ID  and  vimeo.com/ID/PRIVATE_HASH
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-f0-9]+))?/) ||
                     url.match(/player\.vimeo\.com\/video\/(\d+)(?:\?h=([a-f0-9]+))?/)
  if (vimeoMatch) {
    const id   = vimeoMatch[1]
    const hash = vimeoMatch[2]
    return `https://player.vimeo.com/video/${id}?${hash ? `h=${hash}&` : ''}autoplay=1&color=C8A96E&title=0&byline=0&portrait=0`
  }

  return null
}

export default function VideoModal({ item, onClose }) {
  const embedUrl = getEmbedUrl(item?.videoUrl)

  // Close on Escape key
  const handleKey = useCallback((e) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [handleKey])

  if (!item) return null

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

        {/* ── Close button ── */}
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close video">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        {/* ── Video frame ── */}
        <div className={styles.videoWrap}>
          {embedUrl ? (
            <iframe
              src={embedUrl}
              className={styles.iframe}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title={item.title}
            />
          ) : (
            <div className={styles.noVideo}>
              <div className={styles.noVideoIcon}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M6 8l20 8L6 24V8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
              </div>
              <p>No video available yet</p>
            </div>
          )}
        </div>

        {/* ── Meta ── */}
        <div className={styles.meta}>
          <div className={styles.metaLeft}>
            <div className={styles.metaType}>{item.type} · {item.year}</div>
            <div className={styles.metaTitle}>{item.title}</div>
            <div className={styles.metaClient}>{item.client}</div>
          </div>
          <button className={styles.closeLink} onClick={onClose}>
            Close ×
          </button>
        </div>

      </div>
    </div>
  )
}
