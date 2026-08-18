"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AudioLines, ShieldCheck, Zap, Mic, ChevronDown, User, Star } from "lucide-react";
import { useState } from "react";
import { PublicChatbot } from "@/components/PublicChatbot";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    { q: "Is my payment information secure?", a: "Absolutely. We use 256-bit encryption and your voiceprint is securely hashed locally before verification." },
    { q: "Can I make payments in different currencies?", a: "Currently we support INR for domestic transfers, with international support coming soon." },
    { q: "How quickly can I expect my transactions to be processed?", a: "Transactions are lightning-fast and settle in real-time instantly." },
    { q: "How do I sign up?", a: "Simply click 'Get Started', enter your details, record a short voice sample, and you're good to go!" },
  ];

  return (
    <div className="min-h-screen w-full relative bg-slate-50 font-sans selection:bg-cerulean-500 selection:text-white">
      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2 transition-transform hover:scale-105">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand shadow-lg">
            <AudioLines className="h-5 w-5 text-white" strokeWidth={2} />
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">Vaani</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="#features" className="hover:text-cerulean-600 transition-colors">About</Link>
          <Link href="#features" className="hover:text-cerulean-600 transition-colors">Product</Link>
          <Link href="#faq" className="hover:text-cerulean-600 transition-colors">FAQ</Link>
          <Link href="#contact" className="hover:text-cerulean-600 transition-colors">Contact</Link>
        </div>
        <div>
          <Link href="/onboarding?mode=login" className="px-5 py-2.5 rounded-full border-2 border-slate-200 text-sm font-semibold text-slate-700 hover:border-cerulean-500 hover:text-cerulean-600 transition-all">
            Sign In
          </Link>
        </div>
      </nav>

      <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        {/* Abstract Background Blobs */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cerulean-400/20 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/4" />
          <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-mint-400/20 rounded-full blur-[100px] -translate-x-1/2" />
        </div>

        {/* Left Content */}
        <motion.div variants={container} initial="show" animate="show" className="flex-1 text-center lg:text-left z-10">
          <motion.div variants={item} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 mb-6">
            <SparklesIcon className="w-4 h-4 text-cerulean-500" />
            <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Fintech product of the Future</span>
          </motion.div>

          <motion.h1 variants={item} className="font-display text-5xl lg:text-7xl font-bold leading-[1.1] text-slate-900 mb-6 tracking-tight">
            Transfer money <br /> with new <span className="text-cerulean-500">era</span> <br />
            <span className="text-cerulean-500">banking</span>
          </motion.h1>

          <motion.p variants={item} className="text-lg text-slate-500 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
            Say goodbye to passwords and PINs. Our voice biometrics ensure a seamless, highly secure payment experience, allowing you to enjoy peace of mind.
          </motion.p>

          <motion.div variants={item} className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-16">
            <Link href="/onboarding?mode=signup" className="px-8 py-4 rounded-full bg-gradient-brand text-white font-semibold shadow-[0_8px_24px_-8px_rgba(139,92,246,0.5)] hover:shadow-lg hover:-translate-y-0.5 transition-all w-full sm:w-auto text-center">
              Get Started
            </Link>
          </motion.div>

          <motion.div variants={item} className="flex flex-wrap items-center justify-center lg:justify-start gap-8 lg:gap-12">
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">120k+</div>
              <div className="text-xs text-slate-500">Users have the new card</div>
            </div>
            <div className="w-px h-10 bg-slate-200" />
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">10k+</div>
              <div className="text-xs text-slate-500">Orders on the app store</div>
            </div>
            <div className="w-px h-10 bg-slate-200" />
            <div>
              <div className="text-3xl font-bold text-slate-900 mb-1">22%</div>
              <div className="text-xs text-slate-500">Cashback</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Cards Graphic */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 relative w-full max-w-lg lg:max-w-none h-[400px] lg:h-[500px] z-10 hidden sm:block"
        >
          {/* Main Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-48 rounded-2xl border border-white/30 shadow-[0_20px_50px_-10px_rgba(2,132,199,0.5)] p-6 flex flex-col justify-between overflow-hidden z-30 bg-gradient-to-br from-slate-900 via-cerulean-900 to-slate-900 rotate-[-5deg]"
          >
            <div className="flex justify-between items-start relative z-10">
              <AudioLines className="w-8 h-8 text-white" />
              <div className="w-10 h-7 bg-gradient-to-br from-amber-200 to-amber-500 rounded-md shadow-sm" />
            </div>
            <div className="relative z-10">
              <div className="text-white font-mono text-xl tracking-[0.15em] mb-2 drop-shadow-md">**** **** **** 1234</div>
              <div className="flex justify-between items-center text-cerulean-100 text-xs uppercase tracking-wider font-semibold">
                <span className="text-amber-400 font-bold tracking-widest drop-shadow-sm">Gaurav Verma</span>
                <span className="text-amber-400 font-bold tracking-widest drop-shadow-sm">06/24</span>
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-cerulean-500/30 rounded-full blur-2xl" />
            <div className="absolute top-[-20%] left-[-10%] w-32 h-32 bg-white/10 rounded-full blur-xl" />
          </motion.div>

          {/* Secondary Card */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/3 left-1/2 -translate-x-1/3 w-80 h-48 rounded-2xl border border-white/20 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.3)] p-6 flex flex-col justify-between overflow-hidden z-20 bg-gradient-to-br from-mint-500 to-emerald-600 rotate-[5deg] scale-95"
          >
            <div className="flex justify-between items-start relative z-10">
              <AudioLines className="w-8 h-8 text-white" />
              <div className="w-10 h-7 bg-gradient-to-br from-slate-200 to-slate-400 rounded-md shadow-sm opacity-90" />
            </div>
            <div className="relative z-10 mt-auto">
              <div className="text-white font-mono text-xl tracking-[0.15em] mb-2 drop-shadow-md">**** **** **** 5678</div>
              <div className="flex justify-between items-center text-mint-50 text-xs uppercase tracking-wider font-semibold">
                <span>Ananya Sharma</span>
                <span>11/27</span>
              </div>
            </div>
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-white/20 rounded-full blur-2xl" />
          </motion.div>

          {/* Background Dashboard Widget */}
          <div className="absolute bottom-0 left-0 w-64 h-32 bg-white rounded-2xl shadow-[0_16px_40px_-12px_rgba(0,0,0,0.1)] p-4 z-10 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-slate-500">Right Now</span>
              <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-full">On Track</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-slate-900">290</span>
              <span className="text-xs text-slate-500 mb-1">Active User</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-cerulean-500 rounded-full" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Trusted Partners Banner */}
      <section className="bg-cerulean-600 py-10 w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-cerulean-200 text-sm font-medium mb-6 uppercase tracking-wider">Trusted Partner Who Helped Us Succeed</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-80">
            {['Hitech', 'Microsoft', 'NordVPN', 'ROKT', 'The Guardian', 'trivago'].map((partner) => (
              <div key={partner} className="text-white text-xl md:text-2xl font-bold opacity-90 grayscale contrast-200 brightness-200">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standout Features */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">Our Standout Features</h2>
        <p className="text-slate-500 max-w-2xl mx-auto mb-16">Browse through all our features to see how we can enhance your experience.</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {/* Feature 1 */}
          <div className="bg-red-50/50 border border-red-100 rounded-3xl p-8 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-red-500">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Lightning-Fast Transaction</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Whether you're paying bills, making online purchases, or transferring money to friends and family, our system guarantees that your transactions are completed swiftly.</p>
          </div>

          {/* Feature 2 */}
          <div className="bg-mint-50/50 border border-mint-100 rounded-3xl p-8 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-mint-500">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Bank-Grade Security</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Benefit from top-tier security measures that protect your financial data, providing peace of mind with every transaction. We utilize 256-bit encryption end-to-end.</p>
          </div>

          {/* Feature 3 */}
          <div className="bg-cerulean-50/50 border border-cerulean-100 rounded-3xl p-8 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-cerulean-500">
              <Mic className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Voice Biometrics</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Sign your transactions with your voice. Our advanced AI matches your unique vocal traits to verify identity instantly. No more forgotten PINs or passwords.</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white px-6 w-full">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">FAQ</h2>
            <p className="text-slate-500">Got questions? We've got answers. Browse our FAQ section to find quick solutions to common queries.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-slate-200 rounded-2xl p-1 overflow-hidden h-fit">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center text-cerulean-500 shrink-0">
                      <ChevronDown className={`w-4 h-4 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                    </span>
                    {faq.q}
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 py-5 text-sm text-slate-500 leading-relaxed border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-16 text-center flex flex-col items-center">
            <div className="flex justify-center -space-x-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center"><User className="w-5 h-5 text-slate-500" /></div>
              <div className="w-10 h-10 rounded-full bg-cerulean-100 border-2 border-white flex items-center justify-center"><User className="w-5 h-5 text-cerulean-500" /></div>
              <div className="w-10 h-10 rounded-full bg-mint-100 border-2 border-white flex items-center justify-center"><User className="w-5 h-5 text-mint-500" /></div>
            </div>
            <h4 className="font-bold text-slate-900 mb-2">Still Have Questions?</h4>
            <p className="text-sm text-slate-500 mb-6">Can't find the answer you're looking for? Please chat to our friendly team.</p>
            <button 
              onClick={() => window.dispatchEvent(new Event("open-public-chat"))}
              className="inline-flex px-6 py-3 rounded-full bg-cerulean-500 text-white text-sm font-semibold hover:bg-cerulean-600 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">What Our Customer Says</h2>
        <p className="text-slate-500 max-w-2xl mx-auto mb-16">Explore the testimonials from our satisfied clients who have experienced the seamless payment solutions offered by Vaani.</p>

        <div className="grid md:grid-cols-3 gap-6 pt-6">
          {[
            { name: "Shaline Hayden", role: "Product Designer", quote: "Vaani has completely transformed how I send money. The voice verification is like magic. I feel incredibly secure and it takes less than 2 seconds!" },
            { name: "Clay D. Jhonson", role: "Freelancer", quote: "No more fumbling with PINs while I'm at the checkout. I just say my passphrase and it's done. Absolutely brilliant app." },
            { name: "Jayson A. Brown", role: "Business Owner", quote: "The lightning-fast settlements are crucial for my small business. The interface is stunning and my clients love using it too." }
          ].map((t, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-3xl p-8 relative pt-12 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-brand flex items-center justify-center text-white border-4 border-slate-50 shadow-sm">
                <User className="w-5 h-5" />
              </div>
              <div className="flex justify-center gap-1 text-amber-400 mb-4">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div>
                <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                <p className="text-xs text-slate-400">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 max-w-5xl mx-auto mb-20 relative">
        <div className="bg-gradient-to-br from-cerulean-50 to-mint-50 border border-cerulean-100 rounded-[2rem] p-12 text-center shadow-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-white/40 backdrop-blur-sm z-0" />
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Join Us for Fast Transactions</h2>
            <p className="text-slate-500 mb-8 max-w-md mx-auto text-sm">Join us for fast and secure transactions. Start your account now to benefit from our reliable payment solutions.</p>
            <Link href="/onboarding?mode=signup" className="inline-flex px-8 py-4 rounded-full bg-gradient-brand text-white font-semibold shadow-md hover:shadow-lg transition-all">
              Start Your Account Now
            </Link>
            <p className="text-xs text-slate-400 mt-4">No credit card required</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-cerulean-600 pt-16 pb-8 px-6 text-white/90">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <AudioLines className="w-6 h-6 text-white" />
              <span className="text-xl font-bold text-white tracking-tight">Vaani</span>
            </div>
            <p className="text-sm text-cerulean-200 leading-relaxed">
              Vaani is committed to providing you with secure and efficient payment solutions. Our advanced technology ensures security.
            </p>
            <div className="flex gap-3 mt-6">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors text-xs font-bold">f</div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors text-xs font-bold">t</div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-colors text-xs font-bold">in</div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">About</h4>
            <ul className="space-y-3 text-sm text-cerulean-200">
              <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-cerulean-200">
              <li><Link href="#" className="hover:text-white transition-colors">Our Team</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Partner With Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact us</h4>
            <ul className="space-y-3 text-sm text-cerulean-200">
              <li className="flex items-center gap-2">
                <span className="opacity-70">@</span> gauravanshuverma@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <span className="opacity-70">📞</span> +91-6264465576
              </li>
              <li className="flex items-start gap-2">
                <span className="opacity-70 mt-1">📍</span> IIIT-NR , Atal Nagar , Raipur(C.G) 492001
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 text-center text-sm text-cerulean-300">
          © 2026 Vaani. All rights reserved.
        </div>
      </footer>
      <PublicChatbot />
    </div>
  );
}

function SparklesIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4M3 5h4" />
    </svg>
  );
}
