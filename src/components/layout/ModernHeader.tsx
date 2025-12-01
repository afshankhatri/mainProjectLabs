import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { Menu, X, Sun, Moon } from 'lucide-react';

interface ModernHeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function ModernHeader({ currentPage, onNavigate }: ModernHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const navigation = [
    { name: 'Home', page: 'home' },
    { name: 'Services', page: 'services' },
    { name: 'Portfolio', page: 'portfolio' },
    { name: 'About', page: 'about' },
    { name: 'Contact', page: 'contact' },
  ];

  return (
    <header className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-6xl px-4">
      <div className={`
        bg-white/80 dark:bg-card/80 backdrop-blur-lg border border-border/50 
        rounded-2xl shadow-lg transition-all duration-300
        ${isScrolled ? 'shadow-xl bg-white/90 dark:bg-card/90' : ''}
      `}>
        <div className="flex justify-between items-center px-6 py-4">
          {/* Logo */}
          <div 
            className="font-display text-2xl cursor-pointer transition-colors hover:opacity-80"
            onClick={() => onNavigate('home')}
          >
            <span className="text-gradient">BarqLabs</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => onNavigate(item.page)}
                className={`
                  px-4 py-2 rounded-xl transition-all duration-200 text-sm font-medium
                  ${currentPage === item.page
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Theme Toggle & Mobile Menu */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <div className="flex items-center space-x-2 bg-muted/50 rounded-full p-1">
              <Sun size={16} className={`transition-colors ${!isDark ? 'text-primary' : 'text-muted-foreground'}`} />
              <Switch
                checked={isDark}
                onCheckedChange={setIsDark}
                className="data-[state=checked]:bg-primary"
              />
              <Moon size={16} className={`transition-colors ${isDark ? 'text-primary' : 'text-muted-foreground'}`} />
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border/50 p-4 animate-slide-up">
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => {
                    onNavigate(item.page);
                    setIsMenuOpen(false);
                  }}
                  className={`
                    text-left px-4 py-3 rounded-xl transition-all duration-200
                    ${currentPage === item.page
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }
                  `}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}






// i am here on merging of header files ..... modernheader and header in layout folder