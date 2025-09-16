'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const Header = () => {
  const pathname = usePathname();
  
  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Sauna', href: '/sauna' },
    { name: 'Cold Plunge', href: '/cold-plunge' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="bg-white fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-3">
              {/* Logo image */}
              <Image
                src="/header/logo.png"
                alt="Therapiea Logo"
                width={52}
                height={42}
               
              />
              {/* Therapiea text image */}
              <Image
                src="/header/therapiea.png"
                alt="THERAPEIA"
                width={120}
                height={24}
                className="h-6"
              />
            </Link>
          </div>

          {/* Right side - Navigation and Icons */}
          <div className="flex items-center space-x-6">
            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-base font-medium transition-colors duration-200 px-2 py-1 ${
                      isActive 
                        ? 'text-black' 
                        : 'text-[#757575] hover:text-black'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              {/* Search icon */}
              <button
                type="button"
                className="hover:opacity-70 focus:outline-none transition-opacity duration-200"
                aria-label="Search"
              >
                <Image
                  src="/header/search.png"
                  alt="Search"
                  width={20}
                  height={20}
                  className="h-5 w-5"
                />
              </button>

              {/* Shopping cart icon */}
              <button
                type="button"
                className="hover:opacity-70 focus:outline-none transition-opacity duration-200"
                aria-label="Shopping cart"
              >
                <Image
                  src="/header/cart.png"
                  alt="Shopping Cart"
                  width={20}
                  height={20}
                  className="h-5 w-5"
                />
              </button>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  type="button"
                  className="text-[#757575] hover:text-black focus:outline-none focus:text-black"
                  aria-label="Open menu"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
