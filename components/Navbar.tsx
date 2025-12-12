'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Menu, X, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { navigationItems, authLinks } from '@/config/navigation';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative h-12 w-48">
              <Image
                src="/logo.png"
                alt="REC VC PC Logo"
                fill
                className="object-contain object-left"
                priority
              />
            </div>
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`${item.isAdmin
                  ? 'flex items-center space-x-1 text-brand-blue hover:text-brand-darkBlue font-semibold'
                  : 'text-brand-darkGray hover:text-brand-blue'
                  } transition-colors font-medium`}
              >
                {item.isAdmin && <Shield className="w-4 h-4" />}
                <span>{item.name}</span>
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href={authLinks.login.href}
              className="px-5 py-2.5 text-brand-blue font-semibold hover:text-brand-darkBlue transition-colors"
            >
              {authLinks.login.name}
            </Link>
            <Link
              href={authLinks.signup.href}
              className="px-6 py-2.5 bg-brand-blue text-white font-semibold rounded-lg hover:bg-brand-darkBlue transition-all shadow-md hover:shadow-lg"
            >
              {authLinks.signup.name}
            </Link>
          </div>

          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-brand-darkGray" />
            ) : (
              <Menu className="w-6 h-6 text-brand-darkGray" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-4 py-3 ${item.isAdmin
                    ? 'flex items-center space-x-2 bg-brand-blue text-white hover:bg-brand-darkBlue'
                    : 'text-brand-darkGray hover:bg-brand-lightBlue hover:text-brand-blue'
                    } rounded-lg transition-colors font-medium`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.isAdmin && <Shield className="w-4 h-4" />}
                  <span>{item.name}</span>
                </Link>
              ))}
              <Link
                href={authLinks.login.href}
                className="block px-4 py-2 text-brand-blue font-semibold hover:bg-brand-gray rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {authLinks.login.name}
              </Link>
              <Link
                href={authLinks.signup.href}
                className="block px-4 py-2 bg-brand-blue text-white font-semibold rounded-lg text-center hover:bg-brand-darkBlue transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {authLinks.signup.name}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
