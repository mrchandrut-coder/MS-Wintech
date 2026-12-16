import { MapPin, Phone, MessageCircle, ArrowUpRight } from 'lucide-react'
export default function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><div className="footer-brand">MS <span>WINTECH</span></div><p>Modern living. Better tomorrow. Premium uPVC windows and doors for contemporary spaces.</p></div>
      <div><h4>Explore</h4><a href="#about">About us</a><a href="#products">Products</a><a href="#gallery">Gallery</a><a href="#faq">FAQs</a><a href="#contact">Contact</a></div>
      <div><h4>Get in touch</h4><p><Phone size={15}/> <a href="tel:+917305609279">73056 09279</a></p><p><MapPin size={15}/> No. 80, K.K. Nagar, Mangadu, Chennai 600122</p><p><MessageCircle size={15}/> <a href="https://wa.me/917305609279" target="_blank" rel="noreferrer">WhatsApp us</a></p></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} MS WINTECH. All rights reserved.</span><span>Website by Code.Studio</span></div>
  </footer>
}