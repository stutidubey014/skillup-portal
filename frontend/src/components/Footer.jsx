import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa';

const HighlightText = ({ text }) => (
    <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent font-extrabold">
        {text}
    </span>
);

const Footer = () => {
    // Mock links for the footer sections
    const linkSections = [
        { 
            title: "Company", 
            links: [
                { name: "About", path: "/about" }, 
                { name: "Careers", path: "#careers" }, 
                { name: "Partners", path: "#partners" }
            ] 
        },
        { 
            title: "Support", 
            links: [
                { name: "Help Center", path: "#help" }, 
                { name: "Contact Us", path: "/contact" }, 
                { name: "FAQ", path: "#faq" }
            ] 
        },
        { 
            title: "Courses", 
            links: [
                { name: "Web Dev", path: "#webdev" }, 
                { name: "Data Science", path: "#ds" }, 
                { name: "AI/ML", path: "#ai" }
            ] 
        },
    ];

    return (
        <footer className="bg-gray-950 border-t border-gray-800 text-gray-400 py-12">
            <div className="max-w-7xl mx-auto px-4">
                
                {/* Main Content Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 border-b border-gray-800 pb-10 mb-8">
                    
                    {/* Logo and Social */}
                    <div className="col-span-2 md:col-span-1">
                        <Link to="/" className="text-3xl font-bold text-white tracking-wider mb-4 block">
                            <HighlightText text="SkillUp" />
                        </Link>
                        <p className="text-sm mb-4">Empowering the next generation of developers.</p>
                        <div className="flex space-x-4 text-xl">
                            <FaFacebook className="hover:text-indigo-400 transition-colors cursor-pointer" />
                            <FaTwitter className="hover:text-indigo-400 transition-colors cursor-pointer" />
                            <FaYoutube className="hover:text-indigo-400 transition-colors cursor-pointer" />
                            <FaInstagram className="hover:text-indigo-400 transition-colors cursor-pointer" />
                        </div>
                    </div>

                    {/* Navigation Links */}
                    {linkSections.map((section, index) => (
                        <div key={index} className="flex flex-col">
                            <h4 className="text-lg font-semibold text-white mb-4">{section.title}</h4>
                            <ul className="space-y-2">
                                {section.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <Link 
                                            to={link.path} 
                                            className="text-sm hover:text-indigo-400 transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Copyright */}
                <div className="text-center text-sm pt-4">
                    © {new Date().getFullYear()} SkillUp. All rights reserved. | <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
