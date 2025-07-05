import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { to: '/', text: 'Home' },
  { 
    text: 'About Us', 
    subLinks: [
      { to: '/about-us', text: 'Meet The Breeders' },
      { to: '/our-dogs', text: 'Our Dogs' },
      { to: '/testimonials', text: 'Testimonials' },
    ]
  },
  { to: '/available-puppies', text: 'Available Puppies' },
  { to: 'https://portal.swvachihuahua.com/', text: 'Application', external: true },
  { 
    text: 'Payments',
    subLinks: [
      { to: '/payments', text: 'Join Wait List' },
      { to: '/payments', text: 'Make Deposit' },
      { to: '/payments', text: 'Make Payment' },
      { to: 'https://portal.swvachihuahua.com/', text: 'Pay/View Balance', external: true },
    ]
  },
  { to: 'https://www.chihuahuahq.com/', text: 'Chihuahua HQ', external: true },
  { to: '/stud-services', text: 'Stud Services' },
  { to: '/faq', text: 'FAQ' },
  { to: 'https://portal.swvachihuahua.com/', text: 'Puppy Portal', external: true },
  { to: '/admin', text: 'Admin' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const mobileMenuVariants = {
    closed: { opacity: 0, y: "-100%" },
    open: { opacity: 1, y: "0%" }
  };

  const renderLink = (link, isMobile = false) => {
    const baseMobileClass = "block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200";
    const activeMobileClass = "bg-accent/20 text-primary";
    const inactiveMobileClass = "text-text-primary hover:bg-secondary/30 hover:text-primary";
    
    const className = isMobile
      ? ({ isActive }) => `${baseMobileClass} ${isActive ? activeMobileClass : inactiveMobileClass}`
      : ({ isActive }) => `nav-link text-text-primary hover:text-primary transition-colors duration-300 pb-1 ${isActive ? 'nav-active' : ''}`;
    
    const externalClass = isMobile ? `${baseMobileClass} ${inactiveMobileClass}` : 'nav-link text-text-primary hover:text-primary transition-colors duration-300 pb-1';

    if (link.subLinks) {
      if (isMobile) {
        return (
          <div>
            <span className="block px-3 py-2 text-base font-medium text-text-primary font-semibold">{link.text}</span>
            <div className="pl-4 border-l-2 border-accent/30 ml-3">
              {link.subLinks.map(subLink => (
                <div key={subLink.text}>{renderLink(subLink, true)}</div>
              ))}
            </div>
          </div>
        );
      }
      return (
        <DropdownMenu>
          <DropdownMenuTrigger className="nav-link text-text-primary hover:text-primary transition-colors duration-300 pb-1 flex items-center outline-none focus:outline-none ring-0">
            {link.text}
            <ChevronDown size={16} className="ml-1 transition-transform group-data-[state=open]:rotate-180" />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {link.subLinks.map(subLink => (
              <DropdownMenuItem key={subLink.text} asChild className="cursor-pointer dropdown-item">
                {subLink.external ? (
                  <a href={subLink.to} target="_blank" rel="noopener noreferrer" className="w-full">
                    {subLink.text}
                  </a>
                ) : (
                  <NavLink to={subLink.to} className="w-full">
                    {subLink.text}
                  </NavLink>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    if (link.external) {
      return (
        <a
          href={link.to}
          target="_blank"
          rel="noopener noreferrer"
          className={externalClass}
          onClick={isMobile ? () => setIsOpen(false) : undefined}
        >
          {link.text}
        </a>
      );
    }

    return (
      <NavLink
        to={link.to}
        className={className}
        onClick={isMobile ? () => setIsOpen(false) : undefined}
      >
        {link.text}
      </NavLink>
    );
  };

  return (
    <motion.nav 
      className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <NavLink to="/" className="flex items-center text-primary hover:text-accent transition-colors">
            <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/7dd13a51-fa61-400a-bd4a-8701ab3a229f/db0571701519950ff6c3a12570995dd7.png" alt="Southwest Virginia Chihuahua Logo" className="h-12 w-auto" />
          </NavLink>

          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <div key={link.text}>{renderLink(link)}</div>
            ))}
          </div>

          <div className="lg:hidden">
            <button
              onClick={toggleMenu}
              className="text-primary hover:text-accent focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <motion.div 
        variants={mobileMenuVariants}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        transition={{ type: "tween", ease: "easeInOut", duration: 0.3 }}
        className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md shadow-xl overflow-hidden"
      >
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <div key={link.text}>{renderLink(link, true)}</div>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;