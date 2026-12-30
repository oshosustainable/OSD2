import { useEffect, useRef } from 'react'
import { LuArrowLeft, LuArrowRight, LuX } from 'react-icons/lu'

const Lightbox = ({ items, index, onChange, onClose }) => {
  const ref = useRef(null)
  const open = index !== null
  const item = open ? items[index] : null

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const step = (d) => onChange((index + d + items.length) % items.length)

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label="Image viewer"
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {item && (
        <>
          <button type="button" className="icon-btn lightbox-close" aria-label="Close" onClick={onClose}>
            <LuX aria-hidden="true" />
          </button>
          <figure>
            <img src={item.src} alt={item.title} />
            <figcaption>
              <span>
                <strong>{item.title}</strong>
                {item.category && <small>{item.category}</small>}
              </span>
              <span className="lightbox-count">{index + 1} / {items.length}</span>
            </figcaption>
          </figure>
          <button type="button" className="icon-btn lightbox-prev" aria-label="Previous image" onClick={() => step(-1)}>
            <LuArrowLeft aria-hidden="true" />
          </button>
          <button type="button" className="icon-btn lightbox-next" aria-label="Next image" onClick={() => step(1)}>
            <LuArrowRight aria-hidden="true" />
          </button>
        </>
      )}
    </dialog>
  )
}

export default Lightbox
