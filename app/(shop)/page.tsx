import Link from "next/link";

const products = [
  { name: "Heavyweight Box Tee", category: "CORE COLLECTION · 01", price: "$48", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85", tag: "BESTSELLER" },
  { name: "Everyday Overshirt", category: "LAYERING · 02", price: "$118", image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85", tag: "NEW" },
  { name: "Relaxed Utility Pant", category: "BOTTOMS · 03", price: "$98", image: "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=900&q=85", tag: "LOW STOCK" },
  { name: "Everyday Crewneck", category: "CORE COLLECTION · 04", price: "$88", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85", tag: "" },
];

export default function Home() {
  return (
    <main>
      <div className="announcement">FREE SHIPPING ON ORDERS OVER $100 <span>·</span> EASY 30 DAY RETURNS</div>
      <header className="site-header">
        <Link className="wordmark" href="/">CRESHED<span>®</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="#shop">SHOP ALL</Link><Link href="#shop">NEW ARRIVALS</Link><Link href="#story">OUR APPROACH</Link>
        </nav>
        <div className="header-actions"><button aria-label="Search">⌕</button><Link href="/login">ACCOUNT</Link><button className="bag">BAG <span>0</span></button></div>
      </header>

      <section className="hero">
        <div className="hero-image" role="img" aria-label="Model wearing a relaxed, neutral streetwear look" />
        <div className="hero-shade" />
        <div className="hero-copy"><p className="eyebrow">LESS, BUT BETTER. ALWAYS.</p><h1>MADE TO<br />LIVE IN.</h1><p className="hero-description">Thoughtful essentials. Considered in every detail.<br />Made for wherever the day takes you.</p><Link className="button button-light" href="#shop">SHOP THE COLLECTION <span>↗</span></Link></div>
        <div className="hero-index">01 — 03</div><div className="hero-caption">THE EVERYDAY UNIFORM <span>SS / 26</span></div>
      </section>

      <section className="ticker" aria-label="Brand values"><div>BUILT FOR THE EVERY DAY <i>✳</i> GOOD THINGS TAKE TIME <i>✳</i> LESS, BUT BETTER <i>✳</i> BUILT FOR THE EVERY DAY <i>✳</i> GOOD THINGS TAKE TIME <i>✳</i></div></section>

      <section className="shop-section" id="shop"><div className="section-heading"><div><p className="eyebrow">THE CRESHED EDIT</p><h2>Good things.<br className="mobile-break" /> On repeat.</h2></div><Link className="text-link" href="/(shop)/product">VIEW ALL PIECES <span>↗</span></Link></div>
        <div className="product-grid">{products.map((product) => <article className="product-card" key={product.name}><Link href="/product" className="product-photo" style={{ backgroundImage: `url('${product.image}')` }} aria-label={`Shop ${product.name}`}><span className="product-tag">{product.tag || "CRESHED ESSENTIAL"}</span><span className="quick-add">＋</span></Link><div className="product-info"><div><p>{product.category}</p><h3>{product.name}</h3></div><span>{product.price}</span></div><div className="swatches" aria-label="Available colors"><i /><i /><i /></div></article>)}</div>
      </section>

      <section className="manifesto" id="story"><div className="manifesto-image" role="img" aria-label="Details of considered everyday clothing" /><div className="manifesto-copy"><p className="eyebrow">A LITTLE MORE INTENTION</p><h2>Wear it well.<br />Wear it often.</h2><p>We make the pieces you reach for without thinking. Honest materials, useful details, and a fit that feels like yours from day one.</p><Link className="button button-dark" href="/about">GET TO KNOW US <span>↗</span></Link><span className="manifesto-mark">C.</span></div></section>

      <section className="newsletter"><p className="eyebrow">GOOD NOTES, OCCASIONALLY.</p><h2>A little less noise.<br />A little more good stuff.</h2><form><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" placeholder="Your email address" /><button aria-label="Subscribe">↗</button></form><p className="newsletter-note">New pieces, thoughtful stories, and 10% off your first order.</p></section>
      <footer><Link className="wordmark" href="/">CRESHED<span>®</span></Link><p>GOOD THINGS, MADE TO LAST.</p><div><Link href="/about">ABOUT</Link><Link href="/product">SHOP</Link><a href="mailto:hello@creshed.com">CONTACT</a><span>© CRESHED 2026</span></div></footer>
    </main>
  );
}
