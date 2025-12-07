import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, Mail, MapPin, Phone } from "lucide-react";
import BeirutTime from "./BeirutTime";

export default function Footer() {
    return (
        <footer className="bg-black border-t border-brand-blue/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-brand-blue">
                            Dev<span className="text-brand-orange">YaK</span>
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Empowering businesses with cutting-edge software solutions. Desktop apps, websites, and specialized services tailored for the future.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {["Home", "Services", "About", "Contact", "Careers"].map((item) => (
                                <li key={item}>
                                    <Link href={`/#${item.toLowerCase()}`} className="text-gray-400 hover:text-brand-blue text-sm transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center text-gray-400 text-sm">
                                <Mail className="w-4 h-4 mr-2 text-brand-orange" />
                                contact.devyak@gmail.com
                            </li>
                            <li className="flex items-center text-gray-400 text-sm">
                                <Phone className="w-4 h-4 mr-2 text-brand-orange" />
                                +961 81 849 624
                            </li>
                            <li className="flex items-center text-gray-400 text-sm">
                                <MapPin className="w-4 h-4 mr-2 text-brand-orange" />
                                123 Tech Avenue, Innovation City
                            </li>
                        </ul>
                        <BeirutTime />
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
                        <div className="flex space-x-4">
                            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, idx) => (
                                <a key={idx} href="#" className="text-gray-400 hover:text-brand-blue transition-colors">
                                    <Icon className="w-6 h-6" />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 text-sm">
                        © {new Date().getFullYear()} DevYaK. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="text-gray-500 hover:text-white text-sm">Privacy Policy</a>
                        <a href="#" className="text-gray-500 hover:text-white text-sm">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
