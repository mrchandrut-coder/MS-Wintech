import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
const links = [['Home','#home'],['About','#about'],['Products','#products'],['Gallery','#gallery'],['FAQs','#faq'],['Contact','#contact']]
export default function Navbar() {
  const [open,setOpen] = useState(false)
  return <header className="header">
    <div className="container nav-wrap">
      <Logo />
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={()=>setOpen(false)}>Get a quote <ArrowUpRight size={16}/></a>
      </nav>
      <button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
    </div>
  </header>
}