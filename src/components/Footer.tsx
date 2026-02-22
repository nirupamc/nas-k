import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-surface border-t border-border py-12 md:py-16">
            <div className="container mx-auto px-6 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-2">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center font-bold text-black">
                                N
                            </div>
                            <span className="text-2xl font-bold tracking-tight">Nas K Solutions</span>
                        </Link>
                        <p className="text-text/70 max-w-md text-lg">
                            Building exceptional teams by connecting top-tier technical talent
                            with innovative companies globally.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-lg mb-6">Navigation</h4>
                        <ul className="flex flex-col gap-4">
                            <li>
                                <Link to="/" className="text-text/70 hover:text-accent transition-colors">Home</Link>
                            </li>
                            <li>
                                <Link to="/services" className="text-text/70 hover:text-accent transition-colors">Services</Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-text/70 hover:text-accent transition-colors">About Us</Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-text/70 hover:text-accent transition-colors">Contact</Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-lg mb-6">Connect</h4>
                        <ul className="flex flex-col gap-4">
                            <li>
                                <a href="mailto:Naseh@nasksolution.com" className="text-text/70 hover:text-accent transition-colors">
                                    Naseh@nasksolution.com
                                </a>
                            </li>
                            <li className="text-text/70">
                                NASKSOLUTION LLC <br />
                                9020 CAPITOL DR APT 2G <br />
                                DES PLAINES, IL 60016-7032
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-text/50 text-sm">
                        © {new Date().getFullYear()} Nas K Solutions. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-text/50 hover:text-accent transition-colors text-sm">Privacy Policy</a>
                        <a href="#" className="text-text/50 hover:text-accent transition-colors text-sm">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
