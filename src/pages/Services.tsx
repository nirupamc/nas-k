import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

export default function Services() {
    return (
        <div className="w-full bg-bg text-text pb-24">
            <div className="container mx-auto px-6 max-w-4xl pt-32 md:pt-48">

                {/* Our Recruitment Services Section */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-20"
                >
                    <h1 className="text-3xl md:text-5xl font-bold mb-10 tracking-tight text-center md:text-left">Our Recruitment Services.</h1>

                    <div className="mb-12">
                        <h2 className="text-xl font-bold mb-3">Powering Your Workforce, One Hire at a Time</h2>
                        <p className="text-text/70 leading-relaxed text-[15px]">
                            At Nas K Solutions, we connect ambition with opportunity. Whether you're scaling a startup or filling strategic roles at an enterprise level, our recruitment solutions are tailored to meet your specific needs with speed, reliability, and impact.
                        </p>
                    </div>

                    <div className="flex flex-col gap-10">
                        <div>
                            <h3 className="text-xl font-bold mb-2">Permanent Staffing</h3>
                            <p className="font-semibold text-sm mb-2 text-text/90">Build strong, lasting teams</p>
                            <p className="text-text/70 leading-relaxed text-[15px]">
                                We help companies hire top-tier full-time talent across industries and roles, from entry-level to executive. Our consultative approach ensures a perfect cultural and technical fit every time.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Contract & Temporary Staffing</h3>
                            <p className="font-semibold text-sm mb-2 text-text/90">Agility without compromise</p>
                            <p className="text-text/70 leading-relaxed text-[15px]">
                                Need short-term specialists or temporary staff to meet project deadlines or seasonal demand? We deliver vetted professionals quickly and without sacrificing quality.
                            </p>
                        </div>

                        <div className="w-8 h-[1px] bg-border mb-2"></div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Executive Search</h3>
                            <p className="font-semibold text-sm mb-2 text-text/90">Leaders who drive transformation</p>
                            <p className="text-text/70 leading-relaxed text-[15px]">
                                From directors to C-suite, our executive search specialists identify high-impact leaders who align with your company's vision and values. Discreet, strategic, and always on target.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">RPO (Recruitment Process Outsourcing)</h3>
                            <p className="font-semibold text-sm mb-2 text-text/90">Let us manage your hiring</p>
                            <p className="text-text/70 leading-relaxed text-[15px]">
                                Outsource all or part of your recruiting process to Nas K Solutions. We act as an extension of your HR team, optimizing talent pipelines, reducing time-to-fill, and improving the candidate experience.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Startup Hiring Solutions</h3>
                            <p className="font-semibold text-sm mb-2 text-text/90">For founders, by builders</p>
                            <p className="text-text/70 leading-relaxed text-[15px]">
                                We understand the urgency and cultural fit startups require. Our lean and agile hiring approach helps early-stage companies attract high-potential talent quickly and affordably.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Tech & Digital Recruitment</h3>
                            <p className="font-semibold text-sm mb-2 text-text/90">Innovators for the innovation age</p>
                            <p className="text-text/70 leading-relaxed text-[15px]">
                                From software engineers to data scientists and product designers, we recruit for today's most in-demand tech roles across startups, SaaS platforms, and enterprise teams.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Industry-Specific Hiring</h3>
                            <p className="font-semibold text-sm mb-2 text-text/90">Experts for your niche</p>
                            <p className="text-text/70 leading-relaxed text-[15px]">
                                Whether it's healthcare, BFSI, manufacturing, or retail, we bring domain knowledge, relevant talent pools, and a custom hiring approach tailored to your sector.
                            </p>
                        </div>
                    </div>
                </motion.section>

                {/* Industries We Serve Section */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6 }}
                    className="mb-20"
                >
                    <h2 className="text-2xl md:text-4xl font-bold mb-6 text-[#2E8B57] dark:text-[#5ee2a0]">Industries We Serve</h2>

                    <div className="mb-10">
                        <p className="font-semibold text-sm mb-2 text-text/90">Expertise Across Sectors</p>
                        <p className="text-text/70 leading-relaxed text-[15px]">
                            Nas K Solutions supports businesses across diverse industries with deep market knowledge and specialized hiring strategies. Here's where we make an impact:
                        </p>
                    </div>

                    <div className="flex flex-col gap-8">
                        <div>
                            <h3 className="text-xl font-bold mb-2">Information Technology (IT) & Software</h3>
                            <p className="text-text/70 text-sm">
                                From developers and testers to DevOps engineers and product managers — we help tech companies build high-performing teams.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Healthcare & Life Sciences</h3>
                            <p className="text-text/70 text-sm">
                                Recruiting skilled professionals across hospitals, clinics, pharma, biotech, and health-tech sectors.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Banking, Financial Services & Insurance (BFSI)</h3>
                            <p className="text-text/70 text-sm">
                                Placing experts in finance, compliance, risk, fintech, and insurance operations.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Manufacturing & Engineering</h3>
                            <p className="text-text/70 text-sm">
                                Supporting talent needs in core engineering, mechanical, electrical, and production roles.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Retail & E-Commerce</h3>
                            <p className="text-text/70 text-sm">
                                From operations managers to digital marketers, we help retail brands and online platforms hire efficiently.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Telecommunications</h3>
                            <p className="text-text/70 text-sm">
                                Sourcing technical and customer-focused talent for network providers, ISPs, and telecom infrastructure companies.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Logistics & Supply Chain</h3>
                            <p className="text-text/70 text-sm">
                                Staffing roles in procurement, warehouse management, operations, and last-mile delivery.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Education & EdTech</h3>
                            <p className="text-text/70 text-sm">
                                Hiring educators, curriculum developers, tech leads, and support staff for educational institutions and platforms.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Construction & Real Estate</h3>
                            <p className="text-text/70 text-sm">
                                Providing professionals for site management, planning, architecture, and real estate sales.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-2">Media, Advertising & Marketing</h3>
                            <p className="text-text/70 text-sm">
                                Creative and strategic talent for agencies, publishers, and digital marketing teams.
                            </p>
                        </div>
                    </div>
                </motion.section>

                {/* Why Hirebrick section */}
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-2xl md:text-4xl font-bold mb-6 text-[#2E8B57] dark:text-[#5ee2a0]">Why Nas K Solutions?</h2>

                    <ul className="flex flex-col gap-3 mb-12">
                        <li className="flex items-center gap-2 text-[15px]">
                            <Check className="w-4 h-4 text-[#2E8B57] dark:text-[#5ee2a0]" strokeWidth={3} />
                            <span className="italic text-text/80">Fast and accurate hiring</span>
                        </li>
                        <li className="flex items-center gap-2 text-[15px]">
                            <Check className="w-4 h-4 text-[#2E8B57] dark:text-[#5ee2a0]" strokeWidth={3} />
                            <span className="italic text-text/80">Personalized approach for every client</span>
                        </li>
                        <li className="flex items-center gap-2 text-[15px]">
                            <Check className="w-4 h-4 text-[#2E8B57] dark:text-[#5ee2a0]" strokeWidth={3} />
                            <span className="italic text-text/80">Deep talent network across industries</span>
                        </li>
                        <li className="flex items-center gap-2 text-[15px]">
                            <Check className="w-4 h-4 text-[#2E8B57] dark:text-[#5ee2a0]" strokeWidth={3} />
                            <span className="italic text-text/80">Transparent process with real-time updates</span>
                        </li>
                    </ul>

                    <div className="mt-12">
                        <h3 className="text-xl font-bold mb-2">Let's Build Your Dream Team</h3>
                        <p className="text-[15px] font-semibold text-text/90 mb-4">
                            Partner with Nas K Solutions and turn your hiring challenges into growth opportunities.
                        </p>
                        <Link to="/contact" className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium transition-all">
                            Schedule a Call
                        </Link>
                    </div>
                </motion.section>

            </div>
        </div>
    );
}
