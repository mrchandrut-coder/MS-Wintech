import { useState } from 'react'
import { ArrowUpRight, ArrowRight, ShieldCheck, Volume2, Clock3, Wrench, Sparkles, CheckCircle2, Phone, MessageCircle, MapPin, Menu, X, Send, Star } from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { products } from './data/products'

const phone = '917305609279'
const wa = (message) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

function SectionHeading({eyebrow,title,copy}) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>
}
function App() {
  const [form,setForm] = useState({name:'',phone:'',product:'UPVC Doors',message:''})
  const submit = (e) => {
    e.preventDefault()
    const msg = `Hello MS WINTECH,\\nName: ${form.name}\\nPhone: ${form.phone}\\nInterested in: ${form.product}\\nRequirement: ${form.message || 'Please share details and quotation.'}`
    window.open(wa(msg),'_blank','noopener,noreferrer')
  }
  return <>
    <Navbar />
    <main>
      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow light"><span className="eyebrow-line"/> PREMIUM uPVC WINDOWS & DOORS</span>
            <h1>Make every<br/><em>entrance</em> count.</h1>
            <p>Thoughtfully designed uPVC doors and windows that bring style, comfort and lasting value to your space.</p>
            <div className="hero-actions"><a className="button button-gold" href="#products">Explore products <ArrowUpRight size={17}/></a><a className="text-link light-link" href="#contact">Request a quotation <ArrowRight size={17}/></a></div>
            <div className="hero-note"><span className="note-dot"/> Serving Mangadu and Chennai</div>
          </div>
          <div className="hero-caption"><span>01 / 04</span><span>MODERN LIVING. BETTER TOMORROW.</span></div>
        </div>
      </section>

      <section className="trust-strip"><div className="container trust-grid">
        <div><ShieldCheck/><span><b>Quality focused</b><small>Made for everyday living</small></span></div>
        <div><Volume2/><span><b>Noise reduction</b><small>Comfort in your space</small></span></div>
        <div><Clock3/><span><b>Long-lasting style</b><small>Designed to endure</small></span></div>
        <div><Wrench/><span><b>Low maintenance</b><small>Easy everyday care</small></span></div>
      </div></section>

      <section className="section about-section" id="about"><div className="container about-grid">
        <div className="about-visual"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85" alt="Contemporary home entrance" /><div className="image-tag"><span>MS</span><small>WINTECH<br/>uPVC SOLUTIONS</small></div></div>
        <div className="about-copy"><SectionHeading eyebrow="ABOUT MS WINTECH" title={<>A better way to<br/><em>frame your world.</em></>} copy="MS WINTECH brings together modern design and practical uPVC window and door solutions for homes and spaces in Chennai."/><p>From elegant entrances to clean, contemporary window designs, our focus is on helping you find a solution that suits your space and style.</p><a className="text-link" href="#contact">Talk to our team <ArrowUpRight size={17}/></a></div>
      </div></section>

      <section className="section products-section" id="products"><div className="container">
        <SectionHeading eyebrow="OUR COLLECTION" title={<>Designed for the way<br/><em>you live.</em></>} copy="Explore our uPVC door and window range. Ask us about available designs and custom requirements."/>
        <div className="product-grid">{products.map((p,i)=><article className="product-card" key={p.title}>
          <div className="product-image"><img src={p.image} alt={p.title} loading="lazy"/><span className="product-index">0{i+1}</span><a href="#contact" aria-label={`Enquire about ${p.title}`}><ArrowUpRight/></a></div>
          <div className="product-info"><span className="eyebrow">{p.category}</span><h3>{p.title}</h3><p>{p.description}</p><a href={wa(`Hello MS WINTECH, I would like to know more about ${p.title}. Please share available designs and a quotation.`)} target="_blank" rel="noreferrer" className="text-link">Enquire now <ArrowRight size={16}/></a></div>
        </article>)}</div>
      </div></section>

      <section className="benefits-section"><div className="container benefits-grid">
        <div><span className="eyebrow light">THE WINTECH DIFFERENCE</span><h2>Small details.<br/><em>Lasting impact.</em></h2><p>Choose a look that feels right for your home, with product options designed around modern living.</p><a className="button button-outline" href="#contact">Discuss your project <ArrowUpRight size={17}/></a></div>
        <div className="benefit-list">
          {[['Premium quality','A quality-focused approach to every project.'],['Modern designs','Styles to complement contemporary spaces.'],['Strong & durable','Built with everyday use in mind.'],['Low maintenance','Practical solutions for easier upkeep.'],['Professional installation','Installation support as confirmed for your project.']].map(([t,d],i)=><div className="benefit" key={t}><span>0{i+1}</span><div><h3>{t}</h3><p>{d}</p></div><CheckCircle2/></div>)}
        </div>
      </div></section>

      <section className="section gallery-section" id="gallery"><div className="container"><div className="gallery-head"><SectionHeading eyebrow="DESIGN INSPIRATION" title={<>Ideas for your<br/><em>next upgrade.</em></>} copy="A preview of modern door and window styles. Project photographs can be added here as they become available."/></div>
        <div className="gallery-grid"><img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85" alt="Modern interior with large windows" loading="lazy"/><img src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85" alt="Modern glass doors" loading="lazy"/><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85" alt="Modern home architecture" loading="lazy"/></div>
      </div></section>

      <section className="section faq-section" id="faq"><div className="container faq-layout">
        <div><SectionHeading eyebrow="HELP & INFORMATION" title={<>A few things<br/><em>to know.</em></>} copy="Have a question before you begin? Here are a few useful details. Contact MS WINTECH for product-specific information and a quotation."/><a className="text-link" href={wa('Hello MS WINTECH, I have a question about your uPVC windows and doors.') } target="_blank" rel="noreferrer">Ask us on WhatsApp <ArrowUpRight size={16}/></a></div>
        <div className="faq-list">{[
          ['What products does MS WINTECH offer?','MS WINTECH promotes uPVC windows and doors. Contact the team to confirm the available styles, configurations and current options.'],
          ['Can I request a customised quotation?','Yes. Share your product preference, approximate dimensions and project location through the enquiry form. The team can review your requirement and respond with the next steps.'],
          ['Do you provide installation?','Professional installation is mentioned in the supplied business promotion. Please confirm project coverage, installation scope and timelines directly with MS WINTECH.'],
          ['How do I know the final price?','Pricing depends on the selected design, dimensions, hardware and installation requirements. Request a project-specific quotation before making a decision.'],
          ['Which areas do you serve?','The business promotion lists Mangadu, Chennai. Contact the team to confirm service availability for your exact location.']
        ].map(([q,a])=><details className="faq-item" key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div>
      </div></section>

      <section className="location-band"><div className="container location-inner"><div><span className="eyebrow light">LOCAL TO CHENNAI</span><h2>Let's plan your<br/><em>next upgrade.</em></h2><p>No. 80, K.K. Nagar, Mangadu, Chennai – 600122</p></div><div className="location-actions"><a className="button button-gold" href="https://www.google.com/maps/search/?api=1&query=No.+80+K.K.+Nagar+Mangadu+Chennai+600122" target="_blank" rel="noreferrer">Find us on Maps <MapPin size={16}/></a><a className="text-link light-link" href="tel:+917305609279">Call 73056 09279 <Phone size={16}/></a></div></div></section>

      <section className="quote-band"><div className="container quote-inner"><div><span className="eyebrow light">LET'S TALK ABOUT YOUR SPACE</span><h2>Have a project<br/><em>in mind?</em></h2></div><a className="button button-gold" href="#contact">Get a free quotation <ArrowUpRight size={17}/></a></div></section>

      <section className="section contact-section" id="contact"><div className="container contact-grid">
        <div className="contact-copy"><SectionHeading eyebrow="GET IN TOUCH" title={<>Let's make your<br/><em>ideas happen.</em></>} copy="Tell us what you're looking for. Our team can help you with product information and a quotation enquiry."/>
          <div className="contact-detail"><span><Phone/></span><div><small>CALL US</small><a href="tel:+917305609279">73056 09279</a></div></div>
          <div className="contact-detail"><span><MapPin/></span><div><small>VISIT US</small><p>No. 80, K.K. Nagar, Mangadu,<br/>Chennai – 600122</p></div></div>
          <div className="contact-detail"><span><MessageCircle/></span><div><small>WHATSAPP</small><a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">Chat with MS WINTECH</a></div></div>
        </div>
        <form className="enquiry-form" onSubmit={submit}><span className="eyebrow">QUICK ENQUIRY</span><h3>Request a quotation</h3>
          <label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label>
          <label>Phone number<input required type="tel" pattern="[0-9+() -]{8,16}" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Enter your phone number"/></label>
          <label>Interested in<select value={form.product} onChange={e=>setForm({...form,product:e.target.value})}><option>UPVC Doors</option><option>UPVC Windows</option><option>Sliding Doors</option><option>Sliding Windows</option><option>Other / Not sure</option></select></label>
          <label>Tell us about your requirement<textarea rows="3" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Your preferred design, approximate size or location..."/></label>
          <button className="button button-dark" type="submit">Send enquiry on WhatsApp <Send size={16}/></button>
          <small className="form-note">Your message will open in WhatsApp for you to review and send.</small>
        </form>
      </div></section>
    </main>
    <Footer />
    <a className="floating-whatsapp" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle/><span>Chat with us</span></a>
  </>
}
export default App