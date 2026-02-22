import { motion } from 'framer-motion';
import { MapPin, Mail } from 'lucide-react';

export default function Contact() {
    return (
        <div className="w-full">
            <section className="pt-32 pb-24 md:pt-48 md:pb-32 container mx-auto px-6 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-6">Get in touch</h1>
                        <p className="text-xl text-text/70 mb-12 max-w-md">
                            Whether you're looking to hire top talent or find your next elite opportunity, we're here to help.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-accent/20 text-accent-dark dark:text-accent rounded-xl shrink-0">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg mb-1">Email</h4>
                                    <a href="mailto:Naseh@nasksolution.com" className="text-text/70 hover:text-accent transition-colors">
                                        Naseh@nasksolution.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-accent/20 text-accent-dark dark:text-accent rounded-xl shrink-0">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-lg mb-1">Office</h4>
                                    <p className="text-text/70">
                                        NASKSOLUTION LLC<br />
                                        9020 CAPITOL DR APT 2G<br />
                                        DES PLAINES, IL 60016-7032
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-surface p-10 rounded-[2rem] border border-border relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -z-10" />
                        <h3 className="text-2xl font-bold mb-8">Send a message</h3>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-semibold mb-2">Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-bg border border-border px-4 py-3 rounded-xl focus:outline-none focus:border-accent transition-colors"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2">Email</label>
                                <input
                                    type="email"
                                    className="w-full bg-bg border border-border px-4 py-3 rounded-xl focus:outline-none focus:border-accent transition-colors"
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold mb-2">Message</label>
                                <textarea
                                    className="w-full bg-bg border border-border px-4 py-3 rounded-xl focus:outline-none focus:border-accent transition-colors h-32 resize-none"
                                    placeholder="How can we help you?"
                                />
                            </div>
                            <button className="w-full bg-accent text-black font-semibold py-4 rounded-xl hover:bg-accent-dark transition-colors">
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
