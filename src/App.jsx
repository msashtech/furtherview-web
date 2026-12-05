import React, { useState } from 'react';
import { 
  ShieldCheck, PackageX, Truck, MessageSquareWarning, FileBadge, 
  HeadphonesIcon, CheckCircle2, Menu, X, ChevronDown, Check, Info
} from 'lucide-react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ 
    name: '', business: '', email: '', website: '', package: '', requirements: '', date: '' 
  });
  const [selectedAreas, setSelectedAreas] = useState([]);

  const areasList = [
    'Returns and Refunds', 'Cancellations', 'Delivery and Fulfilment', 
    'Complaints Handling', 'Warranties and Guarantees', 'Customer Support'
  ];

  const packageLimits = {
    'Essential': 1, 'Insight': 3, 'Complete': 3, 'Comprehensive': 6, 'Assurance': 3, 'Unsure': 6
  };

  const currentLimit = formData.package ? packageLimits[formData.package] : 6;

  const handleAreaToggle = (area) => {
    if (selectedAreas.includes(area)) {
      setSelectedAreas(selectedAreas.filter(a => a !== area));
    } else if (selectedAreas.length < currentLimit) {
      setSelectedAreas([...selectedAreas, area]);
    }
  };

  const handleEmailDraft = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Assessment Enquiry: ${formData.business}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nBusiness: ${formData.business}\nEmail: ${formData.email}\nWebsite: ${formData.website}\nPreferred Package: ${formData.package || 'Not Selected'}\nSelected Areas: ${selectedAreas.join(', ')}\nPreferred Commencement Date: ${formData.date || 'Not specified'}\n\nRequirements:\n${formData.requirements}`
    );
    window.location.href = `mailto:furtherviewuk@gmail.com?subject=${subject}&body=${body}`;
  };

  const setPackageFromButton = (pkgName) => {
    setFormData({ ...formData, package: pkgName });
    if (selectedAreas.length > packageLimits[pkgName]) {
      setSelectedAreas(selectedAreas.slice(0, packageLimits[pkgName]));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFA] font-['Inter'] text-[#252C30]">
      {/* Header */}
      <header className="bg-[#073E40] text-white py-4 px-6 sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <a href="#" className="flex items-center z-50">
            <img 
              src="/furtherview-logo.png" 
              alt="FurtherView Customer Experience Assurance" 
              className="h-14 md:h-16 w-auto object-contain brightness-0 invert" 
            />
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden lg:flex gap-6 text-sm font-medium items-center">
            <a href="#benefits" className="hover:text-[#478C8B] transition">Benefits</a>
            <a href="#services" className="hover:text-[#478C8B] transition">Assessment Areas</a>
            <a href="#how-it-works" className="hover:text-[#478C8B] transition">How It Works</a>
            <a href="#pricing" className="hover:text-[#478C8B] transition">Pricing</a>
            <a href="#about" className="hover:text-[#478C8B] transition">About</a>
            <a href="#faqs" className="hover:text-[#478C8B] transition">FAQs</a>
            <a href="#contact" className="hover:text-[#478C8B] transition">Contact</a>
            <a href="#contact" className="ml-4 bg-[#478C8B] hover:bg-[#EAF4F3] hover:text-[#073E40] px-4 py-2 rounded font-semibold transition text-sm">
              Request an Assessment
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden z-50 p-2" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden absolute top-full left-0 w-full bg-[#073E40] border-t border-[#478C8B]/30 flex flex-col p-6 shadow-xl space-y-4 text-sm font-medium">
            <a href="#benefits" onClick={() => setIsMobileMenuOpen(false)}>Benefits</a>
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Assessment Areas</a>
            <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)}>How It Works</a>
            <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            <a href="#faqs" onClick={() => setIsMobileMenuOpen(false)}>FAQs</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="bg-[#478C8B] text-white px-4 py-3 rounded text-center font-bold mt-4">
              Request an Assessment
            </a>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="bg-[#073E40] text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-[#478C8B] font-bold tracking-wider uppercase text-xs sm:text-sm mb-4">
            Independent Customer Experience Assurance for UK Online Retailers
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            The customer journey doesn’t end at checkout.
          </h1>
          <p className="text-lg md:text-xl text-[#EAF4F3] mb-10 leading-relaxed max-w-3xl mx-auto">
            Discover what your customers experience after they purchase. FurtherView independently assesses customer-facing policies, published commitments and, where included, customer feedback and live customer journeys. We identify inconsistencies, unnecessary customer friction and practical opportunities to strengthen your post-purchase experience.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#pricing" className="bg-white text-[#073E40] px-8 py-3.5 rounded font-bold hover:bg-[#EAF4F3] transition shadow-lg">
              Explore Assessments
            </a>
            <a href="#contact" className="border border-[#478C8B] text-white px-8 py-3.5 rounded font-bold hover:bg-[#478C8B] transition">
              Request an Assessment
            </a>
          </div>
        </div>
      </section>

      {/* Commercial Benefits */}
      <section id="benefits" className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#073E40] mb-4">Why the post-purchase experience matters</h2>
          <p className="text-[#252C30] leading-relaxed mb-12">
            Businesses invest considerable time and money attracting customers, but unclear policies, inconsistent refund arrangements, delivery difficulties and ineffective customer support can quickly undermine customer confidence.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {[
              "Identify unnecessary customer friction.",
              "Understand inconsistencies in customer-facing information.",
              "Identify potential causes of complaints.",
              "Support customer retention.",
              "Strengthen customer confidence.",
              "Protect brand reputation."
            ].map((benefit, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-[#EAF4F3] rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-[#478C8B] shrink-0 mt-0.5" />
                <span className="text-sm font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 px-6 bg-[#EAF4F3]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#073E40] text-center mb-12">Assessment Areas</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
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
          <div className="bg-white border-l-4 border-[#073E40] p-4 rounded text-sm text-[#252C30] max-w-4xl mx-auto shadow-sm">
            <p className="font-medium">Clients select the assessment areas relevant to their business, within the limits of their chosen package. Assessments are restricted to the agreed scope and do not constitute a review of the entire business.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-[#073E40] text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-8 left-10 right-10 h-0.5 bg-[#EAF4F3] z-0"></div>
            {[
              { step: 1, title: 'Choose your assessment', text: 'Select a package and identify the areas you would like us to assess.' },
              { step: 2, title: 'Confirm your scope', text: 'We agree the assessment requirements, applicable limits, fees and delivery timeframe before work begins.' },
              { step: 3, title: 'Independent assessment', text: 'We review relevant customer-facing information and, depending on your package, targeted customer feedback and agreed live customer journeys.' },
              { step: 4, title: 'Receive your findings', text: 'Receive a confidential professional report containing assessment ratings, evidence-based findings and practical recommendations. Implementation remains the client’s responsibility.' }
            ].map((s, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-[#073E40] text-white flex items-center justify-center text-xl font-bold mb-4 border-4 border-white shadow-sm">
                  {s.step}
                </div>
                <h3 className="font-bold text-[#073E40] mb-2">{s.title}</h3>
                <p className="text-sm text-[#252C30]/80 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 px-6 bg-[#EAF4F3]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#073E40] text-center mb-12">Pricing & Packages</h2>
          
          <div className="grid md:grid-cols-3 gap-8 items-start mb-12">
            {/* Essential */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm flex flex-col h-full">
              <h3 className="text-2xl font-bold text-[#073E40]">Essential</h3>
              <p className="text-xs font-semibold text-[#478C8B] uppercase tracking-wider mb-4">Targeted desktop assessment</p>
              <div className="text-3xl font-bold mb-6">£149</div>
              <ul className="text-sm space-y-3 mb-8 text-[#252C30] flex-grow">
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> 1 assessment area</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Up to 2,500 relevant policy words</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Up to 3 relevant webpages</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Assessment rating and supporting evidence</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Up to 3 prioritised recommendations</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> PDF report of up to 3 pages</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> 1 consolidated round of factual corrections</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Delivery target: 5 working days</li>
              </ul>
              <p className="text-xs text-slate-500 italic mb-6">Customer feedback analysis, live testing and findings meetings are not included.</p>
              <a href="#contact" onClick={() => setPackageFromButton('Essential')} className="block text-center bg-[#073E40] text-white py-3 rounded-lg font-bold hover:bg-[#478C8B] transition">Request Essential</a>
            </div>
            
            {/* Insight */}
            <div className="bg-[#073E40] text-white rounded-2xl p-8 shadow-xl transform lg:-translate-y-4 border-2 border-[#478C8B] flex flex-col h-full">
              <div className="text-xs font-bold uppercase tracking-wider text-[#EAF4F3] bg-[#478C8B] inline-block px-3 py-1 rounded-full mb-4 w-fit">Recommended</div>
              <h3 className="text-2xl font-bold text-white">Insight</h3>
              <p className="text-xs font-semibold text-[#8FD5D4] uppercase tracking-wider mb-4">Enhanced desktop assessment</p>
              <div className="text-3xl font-bold mb-6">£349</div>
              <ul className="text-sm space-y-3 mb-8 text-[#EAF4F3] flex-grow">
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#8FD5D4] mt-0.5 shrink-0"/> Up to 3 assessment areas</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#8FD5D4] mt-0.5 shrink-0"/> Up to 7,500 relevant policy words</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#8FD5D4] mt-0.5 shrink-0"/> Up to 9 relevant webpages</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#8FD5D4] mt-0.5 shrink-0"/> Up to 15 relevant customer reviews across 1 review platform</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#8FD5D4] mt-0.5 shrink-0"/> Assessment scorecard and evidence-based findings</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#8FD5D4] mt-0.5 shrink-0"/> Up to 9 prioritised recommendations</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#8FD5D4] mt-0.5 shrink-0"/> PDF report of up to 5 pages</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#8FD5D4] mt-0.5 shrink-0"/> 1 consolidated round of factual corrections</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#8FD5D4] mt-0.5 shrink-0"/> Delivery target: 7 working days</li>
              </ul>
              <p className="text-xs text-[#8FD5D4] italic mb-6">Live testing and findings meetings are not included.</p>
              <a href="#contact" onClick={() => setPackageFromButton('Insight')} className="block text-center bg-white text-[#073E40] py-3 rounded-lg font-bold hover:bg-[#EAF4F3] transition">Request Insight</a>
            </div>

            {/* Complete */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm flex flex-col h-full">
              <h3 className="text-2xl font-bold text-[#073E40]">Complete</h3>
              <p className="text-xs font-semibold text-[#478C8B] uppercase tracking-wider mb-4">Independent live customer journey assessment</p>
              <div className="text-3xl font-bold mb-6">£595</div>
              <ul className="text-sm space-y-3 mb-8 text-[#252C30] flex-grow">
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Up to 3 assessment areas</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Up to 7,500 relevant policy words</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Up to 9 relevant webpages</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Up to 15 relevant customer reviews across 1 platform</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> 1 agreed live customer journey</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Up to 3 customer contact attempts</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Assessment scorecard and evidence-based findings</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Prioritised action plan & up to 9 recommendations</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> PDF report of up to 8 pages</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> One 30-minute findings meeting</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> 1 consolidated round of factual corrections</li>
                <li className="flex gap-2 items-start"><Check className="w-4 h-4 text-[#478C8B] mt-0.5 shrink-0"/> Delivery target: 15–30 working days</li>
              </ul>
              <p className="text-xs text-slate-500 italic mb-6">Live testing expenditure is funded separately by the client.</p>
              <a href="#contact" onClick={() => setPackageFromButton('Complete')} className="block text-center bg-[#073E40] text-white py-3 rounded-lg font-bold hover:bg-[#478C8B] transition">Request Complete</a>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-16">
            <details className="bg-white border border-slate-200 rounded-lg p-4 group cursor-pointer shadow-sm">
              <summary className="font-bold text-[#073E40] flex justify-between items-center list-none">
                Comprehensive — £995 <ChevronDown className="w-5 h-5 text-[#478C8B] group-open:rotate-180 transition-transform"/>
              </summary>
              <div className="mt-4 text-sm text-[#252C30] space-y-2 border-t pt-4">
                <p>Available on request.</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Up to 6 assessment areas.</li>
                  <li>Up to 15,000 relevant policy words and 18 relevant webpages.</li>
                  <li>Up to 30 relevant customer reviews across a maximum of 2 platforms.</li>
                  <li>Up to 2 agreed live customer journeys, with up to 3 contact attempts per journey.</li>
                  <li>Assessment scorecard, evidence-based findings, prioritised action plan, up to 18 recommendations.</li>
                  <li>PDF report of up to 15 pages.</li>
                  <li>One 45-minute findings meeting.</li>
                  <li>One consolidated round of factual corrections.</li>
                  <li>Delivery target: 15–30 working days.</li>
                  <li>Live testing expenditure is funded separately by the client.</li>
                </ul>
              </div>
            </details>

            <details className="bg-white border border-slate-200 rounded-lg p-4 group cursor-pointer shadow-sm">
              <summary className="font-bold text-[#073E40] flex justify-between items-center list-none">
                Assurance — £995 per quarter <ChevronDown className="w-5 h-5 text-[#478C8B] group-open:rotate-180 transition-transform"/>
              </summary>
              <div className="mt-4 text-sm text-[#252C30] space-y-2 border-t pt-4">
                <p>Available on request, initially for existing assessment clients.</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>One scheduled assessment per quarter.</li>
                  <li>Up to 3 assessment areas, 7,500 policy words, 9 webpages.</li>
                  <li>Up to 15 relevant customer reviews across 1 platform.</li>
                  <li>Up to 2 agreed live customer journeys, up to 3 contact attempts per journey.</li>
                  <li>Reassessment of up to 5 previous findings (up to 2 evidence items and 1,000 words per finding).</li>
                  <li>Up to 9 new recommendations, quarterly report up to 10 pages, 1 improvement tracker update.</li>
                  <li>One 30-minute findings meeting and 1 consolidated round of factual corrections.</li>
                  <li>Delivery target: 15–30 working days from the agreed quarterly commencement date.</li>
                  <li>Live testing expenditure is funded separately. Continuous monitoring, unlimited advisory support and rollover of unused allowances are excluded.</li>
                </ul>
              </div>
            </details>
          </div>

          {/* Pricing Conditions */}
          <div className="bg-[#252C30] text-[#F8FAFA] p-8 rounded-xl max-w-4xl mx-auto shadow-lg text-sm">
            <h3 className="text-xl font-bold text-white mb-4">Assessment Scope and Pricing Conditions</h3>
            <div className="space-y-4 text-white/80">
              <p>All package allowances are maximum limits rather than guaranteed minimum deliverables. Standard assessments cover one legal entity, one brand, one website and one UK customer market.</p>
              <p>Policy reviews are limited to 2,500 relevant words and three relevant webpages per contracted assessment area. Customer feedback, where included, is limited to five relevant reviews per contracted assessment area from the preceding six months. (A review assessed against multiple areas counts towards each applicable area allowance).</p>
              <p>Delivery targets commence following receipt of the agreed service fee, required information and applicable testing funds, subject to the agreed commencement date.</p>
              <p>Standard service fees are payable in advance. Live testing purchases, delivery costs, return postage and other agreed testing expenditure must be funded separately by the client.</p>
              <p>Live testing is restricted to agreed scenarios. Not every assessment area will necessarily be live-tested. Testing concludes at the agreed cut-off, three working days before report delivery, and unresolved scenarios are reported based on their status at that point.</p>
              <p>One consolidated round of factual corrections is included, subject to submission within five working days of report delivery. This does not include additional research, testing or revised assessment objectives. Additional services require written agreement of scope and fees.</p>
              <p>All engagements are subject to an agreed Order Form and applicable Client Terms and Conditions. The enquiry form does not constitute a booking or binding agreement.</p>
              <p className="font-bold text-[#EAF4F3] italic">Prices shown exclude VAT. Confirmation of VAT treatment is required prior to formal engagement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* What Clients Receive */}
      <section className="py-16 px-6 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#073E40] mb-6">Clear findings. Practical recommendations.</h2>
            <p className="text-[#252C30] leading-relaxed mb-6">
              Clients receive a confidential professional assessment report containing applicable findings, ratings, supporting evidence, limitations and recommendations, depending on their chosen package.
            </p>
            <p className="text-[#252C30] leading-relaxed">
              We present our findings clearly, focusing on the friction your customers actually experience and providing actionable steps to resolve it.
            </p>
          </div>
          
          <div className="bg-[#F8FAFA] p-6 sm:p-8 rounded-xl border border-slate-200 shadow-lg relative">
            <div className="absolute top-4 right-4 bg-[#073E40] text-white text-[10px] uppercase font-bold px-2 py-1 rounded">Illustrative Example</div>
            <div className="mb-4 pb-4 border-b border-slate-200">
              <h4 className="text-sm font-bold text-[#073E40] uppercase tracking-wide">Assessment Scorecard</h4>
              <div className="flex gap-2 mt-2">
                <span className="w-1/3 h-2 bg-[#478C8B] rounded-full"></span>
                <span className="w-1/3 h-2 bg-[#478C8B] rounded-full"></span>
                <span className="w-1/3 h-2 bg-slate-300 rounded-full"></span>
              </div>
            </div>
            <div className="space-y-4 text-sm">
              <div>
                <h5 className="font-bold text-[#252C30]">Example Finding</h5>
                <p className="text-[#252C30]/80">Returns policy specifies a 14-day window in the FAQ, but the checkout footer states 30 days.</p>
              </div>
              <div>
                <h5 className="font-bold text-[#252C30]">Supporting Evidence</h5>
                <p className="text-[#252C30]/80 italic">"Screenshot_Checkout_Footer.png" - captured 12/10/2026.</p>
              </div>
              <div>
                <h5 className="font-bold text-[#252C30]">Potential Customer Impact</h5>
                <p className="text-[#252C30]/80">Customer confusion, increased support tickets, and potential disputes over refund eligibility.</p>
              </div>
              <div className="bg-[#EAF4F3] p-4 rounded-lg border-l-4 border-[#073E40]">
                <h5 className="font-bold text-[#073E40]">Practical Recommendation</h5>
                <p className="text-[#073E40]/90">Consolidate all return window references to a single source of truth policy page, updating the checkout footer to link directly to it.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Limitations */}
      <section className="py-12 px-6 bg-[#073E40] text-[#EAF4F3]">
        <div className="max-w-4xl mx-auto text-center text-sm leading-relaxed space-y-4">
          <p>
            <Info className="w-6 h-6 inline-block mb-2 text-[#478C8B]" /><br/>
            FurtherView provides independent, point-in-time and sample-based customer experience assessments. Public customer feedback is indicative and is not treated as independently verified evidence of individual complaints.
          </p>
          <p>
            Our assessments do not constitute legal advice, regulatory compliance certification, formal accreditation or a guarantee that every weakness has been identified. Assessment ratings do not constitute endorsement or certification of a business. Recommendations are advisory, and responsibility for implementation remains with the client.
          </p>
        </div>
      </section>

      {/* About & FAQs */}
      <section id="about" className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          
          <div>
            <h2 className="text-3xl font-bold text-[#073E40] mb-6">About FurtherView</h2>
            <div className="space-y-4 text-[#252C30] leading-relaxed">
              <p>FurtherView was created to provide businesses with an independent perspective on an often-overlooked part of the customer journey: what happens after the sale.</p>
              <p>Our approach combines structured assessments, evidence analysis and professional judgement to identify practical opportunities for improvement.</p>
              <p>We believe independent customer experience assessments should be accessible, proportionate and commercially relevant.</p>
              <p className="font-semibold text-[#073E40] mt-6">Our approach is guided by independence, integrity, evidence, transparency and proportionality.</p>
            </div>
          </div>

          <div id="faqs">
            <h2 className="text-3xl font-bold text-[#073E40] mb-6">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {[
                { q: "Can I choose which areas are assessed?", a: "Yes. You select assessment areas within the limits of your chosen package." },
                { q: "Do you assess our entire business?", a: "No. Assessments are limited to the agreed areas, evidence sources and package allowances." },
                { q: "Do you make purchases from our website?", a: "Only where live testing is included or separately agreed." },
                { q: "Who pays for live testing?", a: "The client provides the required funding in advance. Suitable funding methods may include gift cards, vouchers or advance testing funds." },
                { q: "Will our findings be made public?", a: "Commissioned assessment reports are confidential, subject to agreed contractual and lawful disclosure requirements." },
                { q: "Can you implement the recommendations?", a: "Implementation is not included within standard packages." },
                { q: "Do you guarantee a positive assessment rating?", a: "No. Ratings reflect the evidence obtained within the agreed assessment scope." },
                { q: "Do you require access to customer records?", a: "No. FurtherView does not require identifiable customer records for standard assessments. Any client-provided supporting evidence must be appropriately anonymised before submission." },
                { q: "Can I request additional services?", a: "Yes. Additional work is subject to a separately agreed scope and fee." }
              ].map((faq, i) => (
                <details key={i} className="bg-[#EAF4F3] rounded-lg p-4 group cursor-pointer">
                  <summary className="font-bold text-[#073E40] flex justify-between items-center list-none text-sm">
                    {faq.q} <ChevronDown className="w-4 h-4 text-[#478C8B] group-open:rotate-180 transition-transform shrink-0 ml-2"/>
                  </summary>
                  <p className="mt-3 text-sm text-[#252C30] leading-relaxed border-t border-[#478C8B]/20 pt-3">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-16 px-6 bg-[#EAF4F3]">
        <div className="max-w-3xl mx-auto bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-[#478C8B]/20">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-[#073E40] mb-2">Request an Assessment</h2>
            <p className="text-sm text-[#252C30]/80">Tell us what you need. We'll review your requirements and get in touch.</p>
          </div>
          
          <form onSubmit={handleEmailDraft} className="space-y-6 text-sm">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-[#073E40] uppercase tracking-wide mb-2">Full Name</label>
                <input required type="text" className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none transition" onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#073E40] uppercase tracking-wide mb-2">Business Name</label>
                <input required type="text" className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none transition" onChange={e => setFormData({...formData, business: e.target.value})} />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-[#073E40] uppercase tracking-wide mb-2">Business Email</label>
                <input required type="email" className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none transition" onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#073E40] uppercase tracking-wide mb-2">Website URL</label>
                <input required type="url" className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none transition" onChange={e => setFormData({...formData, website: e.target.value})} />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-[#073E40] uppercase tracking-wide mb-2">Preferred Package</label>
                <select required value={formData.package} className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none transition bg-white" onChange={e => setPackageFromButton(e.target.value)}>
                  <option value="" disabled>Select a package...</option>
                  <option value="Essential">Essential (£149)</option>
                  <option value="Insight">Insight (£349)</option>
                  <option value="Complete">Complete (£595)</option>
                  <option value="Comprehensive">Comprehensive / Assurance</option>
                  <option value="Unsure">Not Sure / Need Advice</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#073E40] uppercase tracking-wide mb-2">Preferred Commencement Date</label>
                <input type="text" placeholder="Optional" className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none transition" onChange={e => setFormData({...formData, date: e.target.value})} />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#073E40] uppercase tracking-wide mb-3 flex items-center justify-between">
                Selected Assessment Areas
                <span className="text-[10px] bg-[#EAF4F3] text-[#073E40] px-2 py-1 rounded">Limit: {currentLimit}</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {areasList.map((area, idx) => (
                  <label key={idx} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${selectedAreas.includes(area) ? 'bg-[#EAF4F3] border-[#478C8B]' : 'bg-slate-50 border-slate-200 hover:bg-slate-100'} ${(selectedAreas.length >= currentLimit && !selectedAreas.includes(area)) ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <input 
                      type="checkbox" 
                      className="accent-[#073E40] w-4 h-4"
                      checked={selectedAreas.includes(area)}
                      onChange={() => handleAreaToggle(area)}
                      disabled={selectedAreas.length >= currentLimit && !selectedAreas.includes(area)}
                    />
                    <span className="font-medium text-[#252C30]">{area}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#073E40] uppercase tracking-wide mb-2">Brief Requirements</label>
              <div className="bg-yellow-50 text-yellow-800 text-xs p-3 rounded-md border border-yellow-200 mb-3 flex items-start gap-2">
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
                <p>Please do not include personal information relating to your customers, payment details or confidential customer records.</p>
              </div>
              <textarea required rows="4" className="p-3 border border-slate-300 rounded-lg w-full focus:ring-2 focus:ring-[#478C8B] outline-none transition" onChange={e => setFormData({...formData, requirements: e.target.value})}></textarea>
            </div>

            <div className="text-xs text-slate-500 bg-slate-50 p-4 rounded-lg">
              <p>We use the information you provide to review and respond to your business enquiry. For further information about how we handle personal data, please read our <a href="#" className="text-[#478C8B] underline hover:text-[#073E40]">Privacy Notice</a>. Submitting this form does not commit you to purchasing an assessment.</p>
              <p className="mt-2 italic">Note: Submitting this form will temporarily open your default email application to deliver your enquiry directly to us securely.</p>
            </div>
            
            <button type="submit" className="w-full bg-[#073E40] text-white py-4 rounded-lg font-bold hover:bg-[#478C8B] transition text-base shadow-md">Submit Enquiry</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#252C30] text-white/70 py-10 px-6 text-xs text-center mt-auto border-t border-[#478C8B]/30">
        <div className="flex justify-center mb-6">
           <img 
              src="/furtherview-logo.png" 
              alt="FurtherView" 
              className="h-12 md:h-14 w-auto object-contain brightness-0 invert opacity-80" 
            />
        </div>
        <p className="mb-6 font-medium tracking-wide">Your business. Through your customers’ eyes.</p>
        <div className="flex flex-wrap justify-center gap-6 mb-6 text-sm">
          <a href="#" className="hover:text-white transition">Privacy Notice</a>
          <a href="#" className="hover:text-white transition">Terms & Conditions</a>
          <a href="mailto:furtherviewuk@gmail.com" className="hover:text-white transition font-semibold">furtherviewuk@gmail.com</a>
        </div>
        <p>&copy; {new Date().getFullYear()} FurtherView. Registration details pending.</p>
      </footer>
    </div>
  );
}
