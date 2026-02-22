import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Target, Zap, ShieldCheck } from 'lucide-react';



const executives = [
    { name: 'Ravi', role: 'Chief Executive Officer', desc: 'Over 15 years scaling elite technical teams at top-tier tech companies globally.' },
    { name: 'Mistry', role: 'Head of Recruiting', desc: 'Specialist in sourcing the top 1% of software engineering talent.' },
    { name: 'Varun Devav', role: 'Director of Operations', desc: 'Ensuring seamless partnerships and client success across all our engagements.' },
    { name: 'Rajesh', role: 'Technical Sourcing Lead', desc: 'Deep technical background allowing for true evaluation of complex engineering skillsets.' }
];

export default function About() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "end start"]
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-bg">
                <div className="container mx-auto px-6 max-w-7xl relative z-10 text-center">

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="max-w-4xl mx-auto mb-16"
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
                            About <span className="bg-[#e2ff5e] text-[#0D1C1F] px-3 py-1 mt-2 md:mt-0 inline-block font-extrabold shadow-sm rounded-sm">Nas K Solutions.</span>
                        </h1>
                        <p className="text-sm md:text-base text-text/50 font-medium">
                            Behind every resume is a story, we help you find the right one.
                        </p>
                    </motion.div>

                    {/* Images and Doodles Layout */}
                    <div className="relative max-w-5xl mx-auto flex flex-col md:flex-row gap-6 justify-center items-center md:items-stretch h-auto md:h-[500px]">

                        {/* Left Doodle (Standing Person) */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="absolute -left-12 md:-left-32 top-0 z-20 w-48 md:w-64 drop-shadow-md hidden sm:block pointer-events-none"
                        >
                            <svg viewBox="0 0 200 400" fill="none" className="w-full h-full">
                                <path d="M100 80 Q120 70 140 40 L150 50 Q120 100 110 120" stroke="black" strokeWidth="2" fill="white" />
                                <path d="M90 80 C60 100 50 150 60 180 L80 170 C70 140 80 110 100 100" stroke="black" strokeWidth="2" fill="white" />
                                <circle cx="100" cy="50" r="15" stroke="black" strokeWidth="2" fill="white" />
                                <path d="M85 50 Q100 30 115 50" stroke="black" strokeWidth="2" fill="#5ee2a0" />
                                <circle cx="95" cy="48" r="1.5" fill="black" />
                                <circle cx="105" cy="48" r="1.5" fill="black" />
                                <path d="M95 55 Q100 60 105 55" stroke="black" strokeWidth="1.5" />

                                <path d="M80 80 L120 80 L115 150 L85 150 Z" stroke="black" strokeWidth="2" fill="#222" />

                                <path d="M85 150 L115 150 L120 220 L80 220 Z" stroke="black" strokeWidth="2" fill="#5ee2a0" />

                                <path d="M85 220 L80 300 Q80 320 90 320 L95 220" stroke="black" strokeWidth="2" fill="white" />
                                <path d="M110 220 L115 280 Q100 300 105 320 L115 320 Q120 300 125 220" stroke="black" strokeWidth="2" fill="white" />

                                <path d="M140 40 L145 25 L155 35 L150 50 Z" stroke="black" strokeWidth="2" fill="#5ee2a0" />
                            </svg>
                        </motion.div>

                        {/* Left Image (Greyscale Office) */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="w-full md:w-1/3 h-64 md:h-full rounded-2xl overflow-hidden relative z-10"
                        >
                            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" alt="Office workspace" className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700" />
                        </motion.div>

                        {/* Right Image (People collaborating) */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="w-full md:w-2/3 h-64 md:h-full rounded-2xl overflow-hidden relative z-10"
                        >
                            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" alt="Team collaborating" className="w-full h-full object-cover shadow-lg" />
                        </motion.div>

                        {/* Right Doodle (Heart carrier) */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                            className="absolute -right-8 md:-right-24 bottom-[-10%] z-20 w-40 md:w-56 drop-shadow-md hidden sm:block pointer-events-none"
                        >
                            <svg viewBox="0 0 200 200" fill="none" className="w-full h-full">
                                <path d="M80 80 Q100 60 120 80 L130 110 Q100 130 90 110 Z" stroke="black" strokeWidth="2" fill="white" />
                                <circle cx="100" cy="50" r="12" stroke="black" strokeWidth="2" fill="white" />
                                <path d="M90 45 Q100 40 110 45" stroke="black" strokeWidth="2" />
                                <path d="M120 80 C140 70 160 90 150 110 L130 110" stroke="black" strokeWidth="2" fill="white" />
                                <path d="M80 80 C60 70 40 90 50 110 L90 110" stroke="black" strokeWidth="2" fill="white" />

                                <path d="M90 110 L80 160 L100 160 L105 130" stroke="black" strokeWidth="2" fill="#e2ff5e" />
                                <path d="M110 120 L130 160 L150 150 L120 110" stroke="black" strokeWidth="2" fill="#e2ff5e" />

                                <path d="M100 100 C100 85 80 85 80 100 C80 115 100 125 100 125 C100 125 120 115 120 100 C120 85 100 85 100 100 Z" stroke="black" strokeWidth="2" fill="#0D1C1F" />

                                <path d="M60 120 C60 110 50 110 50 120 C50 130 60 135 60 135 C60 135 70 130 70 120 C70 110 60 110 60 120 Z" stroke="black" strokeWidth="2" fill="#5ee2a0" />
                            </svg>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="mt-24 max-w-3xl mx-auto"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Building Teams. Fueling Futures.</h2>
                        <p className="text-text/60 leading-relaxed text-sm md:text-base font-medium">
                            At Nas K Solutions, we believe that behind every successful company is a team of people who care about their craft, their purpose, and each other. That's why we don't just recruit. We help you find the right people to build something that lasts. We're more than a recruitment agency, we're your hiring partner. From early-stage startups to growing enterprises, we've helped companies across industries find the talent that doesn't just fill a role, but fits the culture, believes in the mission, and is ready to grow with you.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* 3-Column What Makes Us Different Grid */}
            <section className="py-24">
                <div className="container mx-auto px-6 max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">What Makes Us Different</h2>
                        <p className="text-xl text-text/70">A unique approach to technical recruiting.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Target className="w-10 h-10 text-accent mb-6" />,
                                title: "Precision Matching",
                                desc: "We don't just match keywords. We align technical bar, cultural fit, and trajectory."
                            },
                            {
                                icon: <Zap className="w-10 h-10 text-accent mb-6" />,
                                title: "Streamlined Process",
                                desc: "We respect your time. Expect high-signal candidates and a frictionless hiring loop."
                            },
                            {
                                icon: <ShieldCheck className="w-10 h-10 text-accent mb-6" />,
                                title: "Vetted Quality",
                                desc: "Every candidate undergoes a rigorous technical and behavioral screening by our experts."
                            }
                        ].map((col, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
                                className="bg-surface p-10 rounded-[2rem] border border-border"
                            >
                                {col.icon}
                                <h3 className="text-2xl font-bold mb-4">{col.title}</h3>
                                <p className="text-text/70 text-lg leading-relaxed">{col.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Horizontal Motion Timeline */}
            <section ref={targetRef} className="py-24 bg-text text-bg overflow-hidden relative">
                <div className="container mx-auto px-6 max-w-7xl mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold">Our Process</h2>
                </div>

                <div className="pl-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2))]">
                    <motion.div style={{ x }} className="flex gap-8 w-[200vw] md:w-[150vw]">
                        {[
                            { num: '01', title: 'Discovery', desc: 'Understanding your technical stack, culture, and exact hiring needs.' },
                            { num: '02', title: 'Sourcing strategy', desc: 'Tapping into our private network of elite passive candidates.' },
                            { num: '03', title: 'Rigorous Vetting', desc: 'Conducting initial technical and behavioral assessments.' },
                            { num: '04', title: 'Client Interviews', desc: 'You meet only the top 1% of perfectly calibrated candidates.' },
                            { num: '05', title: 'Offer & Onboarding', desc: 'Navigating negotiations to ensure high closing rates.' }
                        ].map((step, i) => (
                            <div key={i} className="min-w-[300px] md:min-w-[400px] bg-bg/10 p-10 rounded-[2rem] backdrop-blur-sm border border-bg/20">
                                <span className="text-accent font-mono text-xl mb-4 block">{step.num}</span>
                                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                                <p className="text-bg/80 text-lg">{step.desc}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Executive Team Section */}
            <section className="py-32">
                <div className="container mx-auto px-6 max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">Executive Team</h2>
                        <p className="text-xl text-text/70 max-w-2xl">
                            The leaders behind Nas K Solutions driving our vision and setting the bar for technical excellence.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {executives.map((exec, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-50px' }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="group relative"
                            >
                                <div className="aspect-[4/5] w-full bg-surface rounded-3xl mb-6 overflow-hidden relative">
                                    {/* Placeholder Avatar image */}
                                    <div className="absolute inset-0 bg-text/5 flex items-center justify-center group-hover:bg-accent/10 transition-colors duration-500">
                                        <span className="text-6xl text-text/20 font-bold">{exec.name.charAt(0)}</span>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-1">{exec.name}</h3>
                                <p className="text-accent-dark dark:text-accent font-semibold mb-3">{exec.role}</p>
                                <p className="text-text/70 leading-relaxed text-sm">{exec.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
