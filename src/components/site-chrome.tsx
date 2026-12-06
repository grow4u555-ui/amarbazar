import Link from 'next/link';
import { ArrowRight, ShoppingBag, Facebook, Instagram, Youtube, Mail, MapPin } from 'lucide-react';

export function SiteHeader() {
  return (
    <>
      <div className="top-strip"><span>Thoughtfully selected. Fairly priced.</span><span>Everyday shopping, made for India</span></div>
      <header className="site-header">
        <Link href="/" className="brand-mark" aria-label="AmarBazar home">
          <span className="brand-icon"><ShoppingBag size={19} /></span>
          <span>Amar<span>Bazar</span><small>THE EVERYDAY MARKETPLACE</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/">Home</Link><Link href="/#categories">Categories</Link><Link href="/#featured">Discover</Link><Link href="/#story">Our Story</Link>
        </nav>
        <div className="header-actions">
          <Link className="header-login" href="/auth/login">Login</Link>
          <Link className="header-cta" href="/auth/register">Customer Registration <ArrowRight size={15}/></Link>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-brand">
        <Link href="/" className="brand-mark"><span className="brand-icon"><ShoppingBag size={19}/></span><span>Amar<span>Bazar</span><small>THE EVERYDAY MARKETPLACE</small></span></Link>
        <p>Everyday discoveries, brought a little closer.</p>
        <div className="social-links"><a href="https://facebook.com" aria-label="Facebook"><Facebook size={16}/></a><a href="https://instagram.com" aria-label="Instagram"><Instagram size={16}/></a><a href="https://youtube.com" aria-label="YouTube"><Youtube size={16}/></a></div>
      </div>
      <div className="footer-column"><strong>Explore</strong><Link href="/">Home</Link><Link href="/#categories">Categories</Link><Link href="/#featured">Popular picks</Link><Link href="/#story">About AmarBazar</Link><Link href="/auth/register">Customer registration</Link></div>
      <div className="footer-column"><strong>Sell on AmarBazar</strong><Link href="/become-seller">Become a Seller</Link><Link href="/auth/login">Seller Login</Link><Link href="/policies/seller-agreement">Seller Agreement</Link></div>
      <div className="footer-column"><strong>Customer care</strong><a href="mailto:hello@amarbazar.in?subject=AmarBazar%20Support"><Mail size={15}/> Help & Support</a><Link href="/policies/shipping-delivery">Shipping & Delivery</Link><Link href="/policies/return-refund">Returns & Refunds</Link><Link href="/policies/cancellation">Cancellation</Link><Link href="/policies/privacy">Privacy Policy</Link></div>
      <div className="footer-column"><strong>Legal & policies</strong><Link href="/policies">All Policies</Link><Link href="/policies/terms">Terms & Conditions</Link><Link href="/policies/registration-fee">Seller Registration Fee</Link><Link href="/policies/commission-settlement">Commission & Settlement</Link><Link href="/policies/fraud-prevention">Fraud Prevention</Link><Link href="/policies/dispute-resolution">Dispute Resolution</Link><span><MapPin size={15}/> Made for India</span></div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} AmarBazar. All rights reserved.</span><span>Project attribution: Surajit</span></div>
    </footer>
  );
}
