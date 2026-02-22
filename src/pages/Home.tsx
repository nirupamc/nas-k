import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe2, ChevronsRight, AlignEndHorizontal, PieChart, ClipboardCheck, ArrowLeftRight, Plus, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn: any = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-100px' },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const faqs = [
    {
        q: "What types of roles do you specialize in hiring?",
        a: "We cover a wide range of roles across industries from entry-level to executive leadership, including technical, non-technical, permanent, contract, and remote positions."
    },
    {
        q: "How long does it take to fill a position?",
        a: "Our average time-to-fill is between 2-4 weeks, depending on the complexity of the role and your interview process."
    },
    {
        q: "Do you offer remote or international hiring?",
        a: "Yes, we have a global talent pool and specialize in finding top-tier remote candidates worldwide."
    },
    {
        q: "What's included in your recruitment services?",
        a: "We handle everything from sourcing and initial screening to interview scheduling and offer negotiation."
    },
    {
        q: "Can you help with high-volume hiring or project-based needs?",
        a: "Absolutely. Our embedded recruiting model is perfect for scaling teams quickly or handling project-based hiring spikes."
    },
    {
        q: "What industries do you serve?",
        a: "While we have deep expertise in tech and engineering, we serve a wide variety of industries including finance, healthcare, and e-commerce."
    },
    {
        q: "Do you pre-screen candidates before sharing them with us?",
        a: "Yes, every candidate undergoes a rigorous technical and behavioral evaluation before they are presented to you."
    },
    {
        q: "What if the candidate doesn't work out?",
        a: "We offer replacement guarantees for permanent placements to ensure you find the right long-term fit."
    },
    {
        q: "Do you offer executive or leadership hiring?",
        a: "Yes, our executive search team specializes in placing CTOs, VPs of Engineering, and other critical leadership roles."
    },
    {
        q: "How do we get started with Nas K Solutions?",
        a: "Simply schedule a call with us or fill out our contact form, and our team will be in touch to discuss your specific needs."
    }
];

function FaqItem({ faq, isOpen, onClick }: { faq: { q: string, a: string }, isOpen: boolean, onClick: () => void }) {
    return (
        <div className="border-b border-border last:border-0">
            <button
                onClick={onClick}
                className="w-full flex items-center justify-between py-6 text-left focus:outline-none group"
            >
                <span className="font-bold text-lg text-text pr-8 group-hover:text-accent-dark dark:group-hover:text-accent transition-colors">
                    {faq.q}
                </span>
                <div className="w-6 h-6 rounded-full bg-surface shrink-0 flex items-center justify-center text-text/50 group-hover:bg-accent/20 group-hover:text-accent-dark transition-colors">
                    {isOpen ? <X size={14} strokeWidth={3} /> : <Plus size={14} strokeWidth={3} />}
                </div>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                        <p className="pb-6 text-text/70 leading-relaxed max-w-3xl pr-8">
                            {faq.a}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

const Typewriter = ({ words, typingSpeed = 100, deletingSpeed = 50, pauseDelay = 2000 }: { words: string[], typingSpeed?: number, deletingSpeed?: number, pauseDelay?: number }) => {
    const [wordIndex, setWordIndex] = useState(0);
    const [text, setText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const handleType = () => {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                setText(currentWord.substring(0, text.length - 1));
            } else {
                setText(currentWord.substring(0, text.length + 1));
            }

            if (!isDeleting && text === currentWord) {
                setTimeout(() => setIsDeleting(true), pauseDelay);
            } else if (isDeleting && text === '') {
                setIsDeleting(false);
                setWordIndex((prev) => (prev + 1) % words.length);
            }
        };

        const timer = setTimeout(handleType, isDeleting ? deletingSpeed : typingSpeed);
        return () => clearTimeout(timer);
    }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDelay]);

    return (
        <span className="inline-flex items-center min-w-[5em]">
            {text}
            <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                className="inline-block w-[4px] h-[0.9em] bg-current ml-1"
            />
        </span>
    );
};

export default function Home() {
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-bg">
                <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">
                    <div className="max-w-4xl mx-auto flex flex-col items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="inline-block px-4 py-1.5 rounded-full border border-border bg-surface/50 text-sm font-semibold mb-8 text-text/80"
                        >
                            Brick by Brick, We Build Your Dream Team
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
                        >
                            Power Up Your Workforce<br />
                            With <span className="bg-[#e2ff5e] text-[#0D1C1F] px-4 py-1 mx-1 rounded-sm relative inline-block text-left">
                                <Typewriter words={['Doers', 'Builders', 'Innovators', 'Leaders']} />
                                <span className="absolute bottom-0 left-0 w-full h-[6px] bg-[#0D1C1F] opacity-10 blur-[1px]"></span>
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                            className="text-lg md:text-xl text-text/80 mb-10 max-w-2xl leading-relaxed font-medium"
                        >
                            Every <span className="font-bold text-text">minute</span> spent hiring wrong is revenue lost. Nas K Solutions cuts<br className="hidden md:block" /> through the crap and brings you <span className="font-bold text-text">closers fast.</span>
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        >
                            <Link to="/contact" className="inline-flex items-center justify-center gap-3 bg-bg text-text border-2 border-text px-8 py-4 rounded-full font-bold text-lg hover:bg-surface transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
                                <span className="flex gap-1">
                                    <span className="w-2.5 h-2.5 rounded-sm bg-blue-500 shadow-sm"></span>
                                    <span className="w-2.5 h-2.5 rounded-sm bg-yellow-400 shadow-sm"></span>
                                    <span className="w-2.5 h-2.5 rounded-sm bg-red-500 shadow-sm"></span>
                                </span>
                                Schedule a quick call
                            </Link>
                        </motion.div>

                        {/* Features Row */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                            className="flex flex-wrap justify-center gap-x-12 gap-y-6 mt-16 text-sm font-bold text-text/80"
                        >
                            <div className="flex items-center gap-2">
                                <span className="text-xl">🎯</span> Precision Matching
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-xl">🚀</span> Top-Tier Pipeline
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-xl">⚡</span> Faster Closures
                            </div>
                        </motion.div>

                        {/* Video / Image Placeholder */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
                            className="mt-16 w-full max-w-4xl mx-auto rounded-3xl overflow-hidden border-4 border-black/10 dark:border-white/10 shadow-2xl relative aspect-[16/9] bg-surface"
                        >
                            <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=2069&ixlib=rb-4.0.3" alt="Nas K Solutions presentation" className="w-full h-full object-cover" />
                            {/* Play button overlay */}
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group cursor-pointer transition-colors hover:bg-black/30">
                                <div className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                                    <div className="w-0 h-0 border-y-[12px] border-y-transparent border-l-[20px] border-l-black ml-2"></div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Floating Doodles (Absolute positioned) */}
                <div className="absolute top-32 left-[10%] w-12 h-12 opacity-80 animate-[bounce_6s_infinite]">
                    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500 drop-shadow-sm">
                        <circle cx="50" cy="50" r="30" />
                        <circle cx="50" cy="50" r="20" />
                        <circle cx="50" cy="50" r="10" fill="#e2ff5e" />
                        <path d="M70 30 L90 10 M85 10 L90 10 L90 15" stroke="currentColor" />
                    </svg>
                </div>

                <div className="absolute top-48 right-[15%] w-14 h-14 opacity-80 animate-[bounce_7s_infinite_0.5s]">
                    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="text-green-500 drop-shadow-sm">
                        <rect x="20" y="20" width="60" height="40" rx="4" />
                        <path d="M40 60 L60 60 L50 80 Z" fill="#e2ff5e" />
                        <line x1="10" y1="80" x2="90" y2="80" />
                        <path d="M30 50 L40 40 L50 45 L70 25 M65 25 L70 25 L70 30" stroke="currentColor" />
                    </svg>
                </div>

                <div className="absolute top-[40%] left-[5%] w-16 h-16 opacity-80 animate-[bounce_8s_infinite_1s]">
                    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-500 drop-shadow-sm">
                        <circle cx="50" cy="50" r="35" />
                        <path d="M30 40 Q50 20 70 40 Q80 60 50 80 Q20 60 30 40" fill="#e2ff5e" />
                        <circle cx="40" cy="45" r="4" fill="currentColor" />
                        <circle cx="60" cy="45" r="4" fill="currentColor" />
                        <path d="M45 65 Q50 70 55 65" />
                    </svg>
                </div>

                <div className="absolute top-[60%] right-[5%] w-14 h-14 opacity-80 animate-[bounce_6s_infinite_1.5s]">
                    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="text-purple-500 drop-shadow-sm">
                        <circle cx="50" cy="50" r="40" fill="#e2ff5e" />
                        <path d="M30 70 Q50 30 70 70 Z" fill="white" stroke="currentColor" />
                        <circle cx="50" cy="40" r="10" fill="currentColor" />
                        <path d="M25 55 L35 45 M75 55 L65 45" />
                    </svg>
                </div>
            </section>

            {/* Recruitment Services Section */}
            <section className="py-24 bg-[#0D1C1F] text-white">
                <div className="container mx-auto px-6 max-w-7xl relative">
                    <motion.div {...fadeIn} className="text-center mb-24 relative z-10">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
                            Recruitment Services Powered by <span className="bg-[#e2ff5e] text-[#0D1C1F] px-3 py-1 mt-2 md:mt-0 inline-block font-extrabold shadow-sm rounded-sm">Nas K Solutions</span>
                        </h2>
                        <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto font-medium">
                            Fast, flexible hiring built for modern teams. With Nas K Solutions,<br className="hidden md:block" /> you get smart solutions, serious talent, and zero guesswork.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
                        {[
                            {
                                icon: <ChevronsRight className="w-5 h-5 text-[#0D1C1F]" strokeWidth={3} />,
                                title: "Permanent Staffing",
                                desc: "We find long-term, high-impact employees who align with your company's culture and goals."
                            },
                            {
                                icon: <AlignEndHorizontal className="w-5 h-5 text-[#0D1C1F]" strokeWidth={3} />,
                                title: "Contract & Temporary Staffing",
                                desc: "Need short-term talent fast? We provide qualified contractors and freelancers for immediate support."
                            },
                            {
                                icon: <PieChart className="w-5 h-5 text-[#0D1C1F]" strokeWidth={3} />,
                                title: "Executive Search",
                                desc: "For critical leadership roles, we deliver discreet, high-level talent acquisition with precision and confidentiality."
                            },
                            {
                                icon: <Globe2 className="w-5 h-5 text-[#0D1C1F]" strokeWidth={3} />,
                                title: "Remote & Global Hiring",
                                desc: "Access top talent across borders—our global recruitment solutions make remote hiring seamless."
                            },
                            {
                                icon: <ClipboardCheck className="w-5 h-5 text-[#0D1C1F]" strokeWidth={3} />,
                                title: "Skill-Based Assessment",
                                desc: "We conduct technical tests, soft-skill evaluations, and behavioral screenings to ensure quality hires."
                            },
                            {
                                icon: <ArrowLeftRight className="w-5 h-5 text-[#0D1C1F]" strokeWidth={3} />,
                                title: "RPO Services",
                                desc: "Outsource all or part of your hiring process to our expert recruiters for speed and scalability."
                            }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                                className="text-center flex flex-col items-center group"
                            >
                                <div className="w-10 h-10 bg-[#e2ff5e] flex items-center justify-center mb-6 shadow-sm transform group-hover:scale-110 transition-transform duration-300" style={{ clipPath: 'polygon(15% 0, 100% 0, 85% 100%, 0% 100%) rounded-md' }}>
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 tracking-wide">{feature.title}</h3>
                                <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-[280px] font-medium">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Lower CTA */}
                    <motion.div {...fadeIn} className="mt-32 text-center relative max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-[2.5rem] leading-tight font-bold mb-4 tracking-tight">Say Goodbye to the Hassle of Endless Interviews</h2>
                        <p className="text-lg text-white/70 mb-10 font-medium">
                            Let Nas K Solutions deliver pre-vetted, qualified candidates, so you only meet the best.
                        </p>

                        <div className="relative inline-block mt-4">
                            <Link to="/contact" className="inline-flex items-center justify-center bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl relative z-10 w-full md:w-auto">
                                <span className="w-2.5 h-2.5 rounded-sm bg-blue-500 mr-2 shadow-sm"></span>
                                <span className="w-2.5 h-2.5 rounded-sm bg-yellow-500 mr-2 shadow-sm"></span>
                                <span className="w-2.5 h-2.5 rounded-sm bg-red-500 mr-3 shadow-sm"></span>
                                Schedule a Call
                            </Link>

                            {/* Decorative accent marks around button */}
                            <svg className="absolute -right-16 top-0 w-12 h-12 text-white/50 animate-pulse pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                <path d="M4 20 L12 12 M8 22 L16 14" />
                            </svg>
                        </div>

                        <p className="mt-8 text-xs text-white/40 font-medium uppercase tracking-widest">Tell us what you need, we'll handle the rest.</p>

                        {/* Doodle character */}
                        <div className="absolute -bottom-16 -left-6 md:-left-24 w-40 h-40 opacity-90 pointer-events-none scale-75 md:scale-100">
                            <svg viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm">
                                <circle cx="50" cy="30" r="10" />
                                <path d="M47 27 v2 M53 27 v2 M47 33 h6" />
                                <path d="M50 40 v30" />
                                <path d="M50 45 Q30 50 20 40" />
                                <path d="M50 45 Q70 40 80 20" />
                                <path d="M50 70 L35 95 M50 70 L65 95" />
                                <path d="M20 40 m-2 0 a 2 2 0 1 0 4 0 a 2 2 0 1 0 -4 0" fill="white" />
                                <line x1="45" y1="50" x2="55" y2="50" />
                                <line x1="45" y1="60" x2="55" y2="60" />
                            </svg>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-bg">
                <div className="container mx-auto px-6 max-w-4xl">
                    <motion.h2
                        {...fadeIn}
                        className="text-3xl md:text-5xl font-bold text-center mb-12 tracking-tight"
                    >
                        Frequently asked questions!
                    </motion.h2>

                    <motion.div
                        {...fadeIn}
                        className="bg-bg border border-border rounded-xl p-6 md:p-10 shadow-sm"
                    >
                        {faqs.map((faq, index) => (
                            <FaqItem
                                key={index}
                                faq={faq}
                                isOpen={openFaqIndex === index}
                                onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                            />
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
