import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-brand-green rounded-full flex items-center justify-center">
                <span className="text-brand-dark font-bold text-lg">P</span>
              </div>
              <span className="text-2xl font-bold text-brand-dark">Positivus</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#about" className="text-brand-dark hover:text-brand-gray transition-colors">
              About us
            </a>
            <a href="#services" className="text-brand-dark hover:text-brand-gray transition-colors">
              Services
            </a>
            <a href="#use-cases" className="text-brand-dark hover:text-brand-gray transition-colors">
              Use Cases
            </a>
            <a href="#pricing" className="text-brand-dark hover:text-brand-gray transition-colors">
              Pricing
            </a>
            <a href="#blog" className="text-brand-dark hover:text-brand-gray transition-colors">
              Blog
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex">
            <Button 
              variant="outline" 
              className="border-brand-dark text-brand-dark hover:bg-brand-green hover:border-brand-green hover:text-brand-dark transition-all duration-200"
            >
              Request a quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-brand-dark" />
            ) : (
              <Menu className="h-6 w-6 text-brand-dark" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <nav className="flex flex-col space-y-4">
              <a 
                href="#about" 
                className="text-brand-dark hover:text-brand-gray transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                About us
              </a>
              <a 
                href="#services" 
                className="text-brand-dark hover:text-brand-gray transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </a>
              <a 
                href="#use-cases" 
                className="text-brand-dark hover:text-brand-gray transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Use Cases
              </a>
              <a 
                href="#pricing" 
                className="text-brand-dark hover:text-brand-gray transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Pricing
              </a>
              <a 
                href="#blog" 
                className="text-brand-dark hover:text-brand-gray transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </a>
              <Button 
                variant="outline" 
                className="border-brand-dark text-brand-dark hover:bg-brand-green hover:border-brand-green hover:text-brand-dark transition-all duration-200 w-fit mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Request a quote
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
