
import React from 'react';

const navItems = [
  { href: '#vision', label: 'Vision' },
  { href: '#digitalization', label: 'Digitalization' },
  { href: '#sanitation', label: 'Sanitation' },
  { href: '#health', label: 'Health' },
  { href: '#empowerment', label: 'Empowerment' },
  { href: '#funding', label: 'Funding' },
  { href: '#sdg', label: 'SDGs' },
];

export const Header: React.FC = () => {
  return (
    <header className="bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50 border-b border-slate-800">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <a href="#" className="text-white text-3xl font-bold font-['Teko'] tracking-wider">
              INDIA 2030
            </a>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-slate-300 hover:bg-slate-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
