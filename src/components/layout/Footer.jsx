import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gaming-dark border-t border-white/5 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
                {/* Brand */}
                <div className="space-y-6">
                    <Link to="/" className="flex items-center space-x-2">
                        <span className="text-3xl font-black tracking-tighter neon-text">GAMEX</span>
                    </Link>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Ultimate destination for pro gamers and PC enthusiasts. Build your dream setup with the most advanced hardware on the planet.
                    </p>
                    <div className="flex space-x-4">
                        {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                            <a key={i} href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center hover:text-gaming-accent transition-all">
                                <Icon size={18} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Links */}
                <div>
                    <h4 className="font-bold mb-6 text-gaming-accent">STORE</h4>
                    <ul className="space-y-4 text-sm text-gray-400">
                        <li><Link to="/shop" className="hover:text-white transition-colors">Gaming PCs</Link></li>
                        <li><Link to="/shop" className="hover:text-white transition-colors">Components</Link></li>
                        <li><Link to="/shop" className="hover:text-white transition-colors">Laptops</Link></li>
                        <li><Link to="/shop" className="hover:text-white transition-colors">Accessories</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6 text-gaming-accent">TOOLS</h4>
                    <ul className="space-y-4 text-sm text-gray-400">
                        <li><Link to="/builder" className="hover:text-white transition-colors">PC Builder</Link></li>
                        <li><Link to="/compare" className="hover:text-white transition-colors">Compare Tool</Link></li>
                        <li><Link to="/fps" className="hover:text-white transition-colors">FPS Estimator</Link></li>
                        <li><Link to="/support" className="hover:text-white transition-colors">Compatibility Guide</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="font-bold mb-6 text-gaming-accent">CONTACT</h4>
                    <ul className="space-y-4 text-sm text-gray-400">
                        <li className="flex items-center space-x-3">
                            <MapPin size={16} className="text-gaming-pink" />
                            <span>123 RGB Street, Neo-City, CA</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Phone size={16} className="text-gaming-pink" />
                            <span>+1 (800) GAMER-HQ</span>
                        </li>
                        <li className="flex items-center space-x-3">
                            <Mail size={16} className="text-gaming-pink" />
                            <span>support@gamex.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
                <p>© 2026 GAMEX E-commerce. All rights reserved.</p>
                <div className="flex space-x-8">
                    <a href="#" className="hover:text-white">Privacy Policy</a>
                    <a href="#" className="hover:text-white">Terms of Service</a>
                    <a href="#" className="hover:text-white">Cookie Settings</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
