import React, { useState } from 'react';
import { ShieldCheck, PackageX, Truck, MessageSquareWarning, FileBadge, HeadphonesIcon, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [formData, setFormData] = useState({ name: '', business: '', email: '', website: '', package: 'Insight', areas: '', requirements: '' });

  const handleEmailDraft = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Assessment Enquiry: ${formData.business}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nBusiness: ${formData.business}\nEmail: ${formData.email}\nWebsite: ${formData.website}\nPreferred Package: ${formData.package}\nAreas: ${formData.areas}\nRequirements: ${formData.requirements}`);
    window.location.href = `mailto:furtherviewuk@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-[#073E40] text-white py-4 px-6 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <a href="#" className="flex items-center">
            <img 
              src="/furtherview-logo.png" 
              alt="FurtherView Customer Experience Assurance" 
              className="h-14 md:h-16 w-auto object-contain brightness-0 invert" 
            />
          </a>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#services" className="hover:text-[#478C8B] transition">Services</a>
            <a href="#how-it-works" className="hover:text-[#478C8B] transition">How It Works</a>
            <a href="#pricing" className="hover:text-[#478C8B] transition">Pricing</a>
            <a href="#contact" className="hover:text-[#478C8B] transition">Contact</a>
          </nav>
          <a href="#contact" className="bg-[#478C8B] hover:bg-[#EAF4F3] hover:text-[#073E40] px-4 py-2 rounded font-semibold transition text-sm">
            Request an Assessment
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-[#073E40] text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">The customer journey doesn’t end at checkout.</h1>
          <p className="text-lg md:text-xl text-[#EAF4F3] mb-10 leading-relaxed">
            Discover what your customers experience after they purchase. FurtherView provides independent, evidence-based assessments that identify customer friction, inconsistencies and opportunities to strengthen your post-purchase experience.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#pricing" className="bg-white text-[#073E40] px-6 py-3 rounded font-bold hover:bg-[#EAF4F3] transition">Explore Assessments</a>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-[#073E40] mb-4">See your business from a different perspective.</h2>
          <p className="text-[#252C30] leading-relaxed">
            Businesses invest considerable time and money attracting customers. What happens after the sale can be just as important. Unclear returns policies, inconsistent refund commitments, delivery problems and difficult customer support can undermine confidence. We help you identify friction and protect your reputation before issues escalate.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 px-6 bg-[#EAF4F3]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#073E40] text-center mb-12">Areas of Assessment</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Returns and Refunds', icon: PackageX, desc: 'Clarity, accessibility and consistency of eligibility, arrangements, timescales and costs.' },
              { title: 'Cancellations', icon: ShieldCheck, desc: 'Advertised arrangements, instructions, restrictions and potential barriers.' },
              { title: 'Delivery and Fulfilment', icon: Truck, desc: 'Commitments, tracking, communication and delivery problem arrangements.' },
              { title: 'Complaints Handling', icon: MessageSquareWarning, desc: 'Submission, resolution and escalation information.' },
              { title: 'Warranties and Guarantees', icon: FileBadge, desc: 'Advertised coverage, eligibility, exclusions and claims.' },
              { title: 'Customer Support', icon: HeadphonesIcon, desc: 'Accessibility, clarity and, where tested, effectiveness.' }
            ].map((s, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-[#478C8B]/20">
                <s.icon className="w-8 h-8 text-[#478C8B] mb-4" />
                <h3 className="font-bold text-[#252C30] mb-2">{s.title}</h3>
                <p className="text-sm text-[#252C30]/80">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#073E40] text-center mb-12">Transparent Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <div className="border border-slate-200 rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-[#073E40]">Essential</h3>
              <div className="text-3xl font-bold my-4">£149</div>
              <ul className="text-sm space-y-3 mb-8 text-[#252C30]">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> 1 area assessed</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> 2,500 policy words / 3 webpages</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> Assessment rating & evidence report (up to 3 pages)</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> Up to 3 recommendations</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> 5 working days delivery</li>
              </ul>
            </div>
            
            <div className="bg-[#073E40] text-white rounded-2xl p-8 shadow-md transform md:-translate-y-4 border-2 border-[#478C8B]">
              <div className="text-xs font-bold uppercase tracking-wider text-[#478C8B] mb-2">Recommended</div>
              <h3 className="text-xl font-bold">Insight</h3>
              <div className="text-3xl font-bold my-4">£349</div>
              <ul className="text-sm space-y-3 mb-8">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> Up to 3 areas assessed</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> 7,500 policy words / 9 webpages</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> 15 review allocations across 1 platform</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> Scorecard, findings, up to 9 recommendations</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> 7 working days delivery</li>
              </ul>
            </div>

            <div className="border border-slate-200 rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-[#073E40]">Complete</h3>
              <div className="text-3xl font-bold my-4">£595</div>
              <ul className="text-sm space-y-3 mb-8 text-[#252C30]">
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> Up to 3 areas assessed</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> 1 live journey & up to 3 contact attempts</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> Prioritised action plan & scorecard</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> 30-minute consultation meeting</li>
                <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-[#478C8B] mt-0.5"/> 15–30 working days delivery</li>
              </ul>
            </div>
          </div>
          <p className="text-center text-xs text-[#252C30]/70 mt-6">Comprehensive (£995) and Assurance packages available on request. Live test costs are client-funded separately.</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-6 bg-[#EAF4F3]">
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-[#478C8B]/20">
          <h2 className="text-2xl font-bold text-[#073E40] mb-6">Request an Assessment</h2>
          <form onSubmit={handleEmailDraft} className="space-y-4 text-sm">
            <div className="grid md:grid-cols-2 gap-4">
              <input required type="text" placeholder="Full Name" className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none" onChange={e => setFormData({...formData, name: e.target.value})} />
              <input required type="text" placeholder="Business Name" className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none" onChange={e => setFormData({...formData, business: e.target.value})} />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <input required type="email" placeholder="Business Email" className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none" onChange={e => setFormData({...formData, email: e.target.value})} />
              <input required type="url" placeholder="Website URL" className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none" onChange={e => setFormData({...formData, website: e.target.value})} />
            </div>
            <select required className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none" onChange={e => setFormData({...formData, package: e.target.value})}>
              <option value="Insight">Preferred Package: Insight (£349)</option>
              <option value="Essential">Essential (£149)</option>
              <option value="Complete">Complete (£595)</option>
              <option value="Comprehensive">Comprehensive / Assurance</option>
              <option value="Unsure">Unsure / Need Advice</option>
            </select>
            <input required type="text" placeholder="Selected Areas (e.g. Returns, Delivery)" className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none" onChange={e => setFormData({...formData, areas: e.target.value})} />
            <textarea placeholder="Brief requirements and preferred commencement date..." rows="4" className="p-3 border rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none" onChange={e => setFormData({...formData, requirements: e.target.value})}></textarea>
            <p className="text-xs text-slate-500">By submitting, you agree to our privacy notice. No payment is required to submit an enquiry.</p>
            <button type="submit" className="w-full bg-[#073E40] text-white py-3 rounded-lg font-bold hover:bg-[#478C8B] transition">Submit Enquiry via Email</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#252C30] text-white/70 py-10 px-6 text-xs text-center mt-auto">
        <div className="flex justify-center mb-6">
           <img 
              src="/furtherview-logo.png" 
              alt="FurtherView" 
              className="h-12 md:h-14 w-auto object-contain brightness-0 invert opacity-80" 
            />
        </div>
        <p className="mb-6 font-medium tracking-wide">Your business. Through your customers’ eyes.</p>
        <div className="flex justify-center gap-6 mb-6 text-sm">
          <a href="#" className="hover:text-white transition">Privacy Notice</a>
          <a href="#" className="hover:text-white transition">Terms & Conditions</a>
          <a href="mailto:furtherviewuk@gmail.com" className="hover:text-white transition">furtherviewuk@gmail.com</a>
        </div>
        <p>&copy; {new Date().getFullYear()} FurtherView. Registration details pending.</p>
      </footer>
    </div>
  );
}
