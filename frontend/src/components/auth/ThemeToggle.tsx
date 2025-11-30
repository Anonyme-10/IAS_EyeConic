import { useTheme } from '../../contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 group"
      aria-label="Toggle theme"
    >
      <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-eyeconic-primary/20 to-eyeconic-accent/20 backdrop-blur-md border border-eyeconic-primary/30 hover:border-eyeconic-primary/60 transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-eyeconic group-hover:scale-110">
        {/* Icon container with rotation */}
        <div className="relative w-8 h-8 transition-transform duration-500 group-hover:rotate-180">
          {theme === 'dark' ? (
            // Moon icon for dark mode
            <svg 
              className="w-8 h-8 text-eyeconic-primary transition-colors"
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          ) : (
            // Darker moon icon for sombre mode
            <svg 
              className="w-8 h-8 text-eyeconic-accent transition-colors"
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          )}
        </div>
        
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-eyeconic-primary/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      
      {/* Tooltip */}
      <div className="absolute top-full right-0 mt-3 px-3 py-1.5 bg-gray-900/90 backdrop-blur-sm rounded-lg border border-eyeconic-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap text-xs text-eyeconic-light font-mono pointer-events-none">
        {theme === 'dark' ? 'Mode Sombre' : 'Mode Dark'}
        <div className="absolute -top-1 right-6 w-2 h-2 bg-gray-900 border-t border-l border-eyeconic-primary/20 rotate-45" />
      </div>
    </button>
  );
}
