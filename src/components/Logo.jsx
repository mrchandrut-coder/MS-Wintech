export default function Logo() {
  return (
    <a className="brand" href="#home" aria-label="MS WINTECH home">
      <img src={`${import.meta.env.BASE_URL}images/ms-wintech-logo-crop.jpg`} alt="MS WINTECH – uPVC Windows & Doors" onError={(e) => { e.currentTarget.style.display = 'none' }} />
      <span className="brand-fallback"><span className="brand-mark">⌂</span><span><b>MS <i>WINTECH</i></b><small>uPVC WINDOWS & DOORS</small></span></span>
    </a>
  )
}