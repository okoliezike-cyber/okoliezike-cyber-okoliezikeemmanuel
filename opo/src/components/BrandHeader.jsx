export default function BrandHeader() {
  return (
    <header className="brand-header">
      <div className="brand-identity">
        <span className="brand-mark">OPØ</span>
        <span className="brand-name">Apparel</span>
      </div>
      <nav className="brand-nav" aria-label="Primary">
        <a href="#products">Shop</a>
        <a href="#collections">Collections</a>
        <a href="#about">About</a>
      </nav>
    </header>
  )
}
