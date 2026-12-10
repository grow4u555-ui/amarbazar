import Link from 'next/link';
import ScrollEffects from '@/components/scroll-effects';
import {
  ArrowRight, ShoppingBag, Search, UserRound, Heart, Truck, ShieldCheck,
  Headphones, Sparkles, Facebook, Instagram, Youtube, Mail, Phone, MapPin,
  ChevronRight, PackageCheck, CreditCard
} from 'lucide-react';

const products = [
  { name: 'Minimal Everyday Watch', category: 'Accessories', price: '₹1,499', oldPrice: '₹2,499', badge: 'Best Seller', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=85' },
  { name: 'Studio Wireless Headphones', category: 'Electronics', price: '₹2,299', oldPrice: '₹3,499', badge: '20% OFF', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=85' },
  { name: 'Classic Street Sneakers', category: 'Fashion', price: '₹1,899', oldPrice: '₹2,799', badge: 'Popular', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85' },
  { name: 'Modern Home Accent', category: 'Home & Living', price: '₹899', oldPrice: '₹1,299', badge: 'New Arrival', image: 'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900&q=85' },
];

const categories = [
  { name: 'Electronics', detail: 'Smart tech for everyday life', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=85' },
  { name: 'Fashion', detail: 'Find your everyday style', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=85' },
  { name: 'Home & Living', detail: 'Make your space yours', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=85' },
];

export default function HomePage() {
  return (
    <main className="market-shell min-h-screen">
      <ScrollEffects />
      <section className="hero-section" data-reveal>
        <div className="hero-copy">
          <p className="eyebrow"><Sparkles size={14}/> A better way to shop</p>
          <h1>Find your <em>everyday</em><br/>kind of wonderful.</h1>
          <p className="hero-description">Discover thoughtful finds, trusted sellers and little things that make life better. All in one place, made for India.</p>
          <div className="hero-buttons"><Link href="/auth/register" className="button-primary">Explore AmarBazar <ArrowRight size={17}/></Link><a href="#story" className="button-outline">Get to know us <ChevronRight size={16}/></a></div>
          <div className="hero-trust"><span><ShieldCheck size={17}/> Trusted sellers</span><span><PackageCheck size={17}/> Easy shopping</span><span><Heart size={17}/> Made for you</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image" role="img" aria-label="Curated lifestyle products in a warm modern store"/>
          <div className="hero-image-note"><span>THE AMARBAZAR EDIT</span><strong>Good finds.<br/>Good feelings.</strong><small>Explore a world of everyday essentials.</small></div>
          <div className="floating-stamp"><span>CURATED</span><strong>with care</strong><span>FOR EVERYDAY</span></div>
        </div>
      </section>

      <section className="intro-section" id="story" data-reveal>
        <div className="intro-photo" role="img" aria-label="Warm, carefully styled home and lifestyle products"><span className="photo-caption">Little details. Big difference.</span></div>
        <div className="intro-copy">
          <p className="eyebrow">A little about us</p>
          <h2>More than just<br/>a place to <em>shop.</em></h2>
          <p>We believe great shopping should feel simple, inspiring and dependable. AmarBazar brings independent sellers and everyday essentials together, so discovering something you love feels effortless.</p>
          <ul><li><CheckIcon/> Carefully selected products</li><li><CheckIcon/> Sellers you can shop with confidence</li><li><CheckIcon/> Clear prices and convenient delivery</li><li><CheckIcon/> Support when you need it</li></ul>
          <Link href="/auth/register" className="text-link">Discover AmarBazar <ArrowRight size={16}/></Link>
        </div>
      </section>

      <section className="category-section" id="categories" data-reveal>
        <div className="section-heading"><div><p className="eyebrow">Explore your interests</p><h2>Shop by <em>category</em></h2></div><Link href="/auth/register" className="text-link">Explore all <ArrowRight size={16}/></Link></div>
        <div className="category-grid">{categories.map((item) => <Link href="/auth/register" className="category-card" key={item.name}><div className="category-image" style={{backgroundImage: `url("${item.image}")`}}/><div className="category-overlay"><span>{item.detail}</span><strong>{item.name}</strong><i><ArrowRight size={17}/></i></div></Link>)}</div>
      </section>

      <section className="featured-section" id="featured" data-reveal>
        <div className="section-heading centered"><div><p className="eyebrow">The community favourites</p><h2>Popular <em>picks</em></h2><p className="section-subtitle">A few things worth a closer look.</p></div></div>
        <div className="product-grid">{products.map((product) => <article className="product-card" key={product.name}><div className="product-image-wrap"><div className="product-image" style={{backgroundImage: `url("${product.image}")`}}/><span className="product-badge">{product.badge}</span><Link href="/auth/register" className="product-heart" aria-label={`Save ${product.name}`}><Heart size={17}/></Link></div><div className="product-info"><span className="product-category">{product.category}</span><h3>{product.name}</h3><div className="product-price"><strong>{product.price}</strong><del>{product.oldPrice}</del></div><Link href="/auth/register" className="product-add">Discover product <ArrowRight size={15}/></Link></div></article>)}</div>
        <div className="featured-action"><Link href="/auth/register" className="button-outline">Explore the marketplace <ArrowRight size={16}/></Link></div>
      </section>

      <section className="benefits-bar" id="benefits" data-reveal>
        <div><span className="benefit-icon"><Truck size={21}/></span><p><strong>Convenient delivery</strong><small>Across India</small></p></div>
        <div><span className="benefit-icon"><ShieldCheck size={21}/></span><p><strong>Shop with confidence</strong><small>Trust at every step</small></p></div>
        <div><span className="benefit-icon"><CreditCard size={21}/></span><p><strong>Flexible payments</strong><small>Convenient checkout</small></p></div>
        <div><span className="benefit-icon"><Headphones size={21}/></span><p><strong>Here to help</strong><small>Customer support</small></p></div>
      </section>

      <section className="newsletter-section" data-reveal><div><p className="eyebrow">Stay in the loop</p><h2>A little good news<br/>for your <em>inbox.</em></h2><p>Be first to hear about new finds, special offers and stories from AmarBazar.</p></div><form className="newsletter-form" action="/auth/register"><label htmlFor="newsletter-email">Your email address</label><div><input id="newsletter-email" type="email" placeholder="you@example.com" required/><button type="submit" aria-label="Join AmarBazar"><ArrowRight size={18}/></button></div><small>By joining, you agree to receive updates from AmarBazar.</small></form></section>


    </main>
  );
}

function CheckIcon() {
  return <span className="check-icon">✓</span>;
}
