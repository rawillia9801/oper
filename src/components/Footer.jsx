import React from 'react';
import { NavLink } from 'react-router-dom';
import { Facebook, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { to: '/about-us', text: 'About' },
    { to: '/available-puppies', text: 'Puppies' },
    { to: '/application', text: 'Apply' },
    { to: '/faq', text: 'FAQ' },
  ];

  const socialLinks = [
    { href: 'https://www.facebook.com/SWVAChihuahua/', icon: <Facebook size={24} />, label: 'Facebook' },
    { href: 'mailto:contact@swvachihuahua.com', icon: <Mail size={24} />, label: 'Email' },
  ];

  return (
    <footer className="footer">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 items-start">
          <div className="md:col-span-1 lg:col-span-1">
            <NavLink to="/" className="inline-flex items-center text-white hover:text-accent transition-colors">
              <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/7dd13a51-fa61-400a-bd4a-8701ab3a229f/db0571701519950ff6c3a12570995dd7.png" alt="Southwest Virginia Chihuahua Logo" className="h-10 w-auto" />
            </NavLink>
            <p className="mt-4 text-sm text-secondary leading-relaxed">
              Breeding healthy, happy, and well-socialized Chihuahua puppies with love and care.
            </p>
          </div>

          <div className="mt-8 md:mt-0">
            <span className="font-semibold text-white uppercase tracking-wider text-sm">Quick Links</span>
            <ul className="mt-4 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className="text-base text-secondary hover:text-accent transition-colors duration-300"
                  >
                    {link.text}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mt-8 md:mt-0">
            <span className="font-semibold text-white uppercase tracking-wider text-sm">Contact Us</span>
             <ul className="mt-4 space-y-2">
              <li><p className="text-base text-secondary">Southwest Virginia Chihuahua</p></li>
              <li><a href="tel:+12763780005" className="text-base text-secondary hover:text-accent transition-colors duration-300">(276) 378-0005</a></li>
              <li><a href="mailto:contact@swvachihuahua.com" className="text-base text-secondary hover:text-accent transition-colors duration-300">contact@swvachihuahua.com</a></li>
            </ul>
          </div>

          <div className="mt-8 md:mt-0 md:col-span-3 lg:col-span-1">
            <span className="font-semibold text-white uppercase tracking-wider text-sm">Connect</span>
            <div className="flex space-x-4 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-secondary hover:text-accent transition-colors duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
             <p className="mt-6 text-sm text-secondary">
              Follow us for puppy updates and cute photos!
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-secondary/30 pt-8 text-center">
          <p className="text-sm text-secondary">
            &copy; {currentYear} Southwest Virginia Chihuahua. All Rights Reserved. 
            <NavLink to="/privacy-policy" className="ml-2 hover:text-accent underline">Privacy Policy</NavLink> | 
            <NavLink to="/terms-of-service" className="ml-1 hover:text-accent underline">Terms of Service</NavLink> |
            <NavLink to="/admin" className="ml-1 hover:text-accent underline">Admin</NavLink>
          </p>
           <p className="text-xs text-secondary/70 mt-2">
            Website lovingly crafted.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;