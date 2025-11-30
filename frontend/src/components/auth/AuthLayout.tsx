import React from "react";
import ThemeToggle from "./ThemeToggle";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

/**
 * AuthLayout - Eye-themed authentication layout
 * Features: Animated eye logo, floating particles, scanning effects, responsive, theme toggle
 */
export default function AuthLayout({
  children,
  title,
  subtitle,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full bg-eyeconic-darker relative overflow-hidden flex items-center justify-center p-4 transition-colors duration-500">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-eyeconic-primary/10 via-eyeconic-accent/5 to-transparent blur-3xl animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-eyeconic-glow/15 to-transparent blur-3xl animate-float-slower" />
        <div className="absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full bg-eyeconic-primary/5 blur-2xl animate-float" />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />

        {/* Scanning lines (iris scan effect) */}
        <div className="absolute inset-0">
          <div className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-eyeconic-primary/40 to-transparent animate-scan-vertical" />
          <div className="absolute w-[2px] h-full bg-gradient-to-b from-transparent via-eyeconic-primary/40 to-transparent animate-scan-horizontal" />
        </div>

        {/* Floating particles */}
        {React.useMemo(() => {
          const particles = Array.from({ length: 15 }).map((_, i) => {
            const left = `${Math.random() * 100}%`;
            const top = `${Math.random() * 100}%`;
            const animationDelay = `${Math.random() * 5}s`;
            const animationDuration = `${8 + Math.random() * 12}s`;
            return (
              <div
                key={i}
                className="absolute w-1 h-1 bg-eyeconic-primary/40 rounded-full animate-particle"
                style={{
                  left,
                  top,
                  animationDelay,
                  animationDuration,
                }}
              />
            );
          });
          return particles;
        }, [])}
      </div>

      {/* Main auth card */}
      <div className="relative z-10 w-full max-w-md">
        {/* Logo and branding */}
        <div className="text-center mb-8">
          {/* Animated eye logo container */}
          <div className="inline-block relative mb-6">
            {/* Rotating outer ring */}
            <div className="absolute inset-0 w-24 h-24 rounded-full border-[3px] border-eyeconic-primary/30 border-t-eyeconic-primary animate-spin-slow" />

            {/* Pulsing middle ring */}
            <div className="absolute inset-1 w-[88px] h-[88px] rounded-full border-2 border-eyeconic-accent/40 animate-pulse-ring" />

            {/* Eye logo with glow */}
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-eyeconic-primary to-eyeconic-accent shadow-eyeconic-lg animate-glow flex items-center justify-center overflow-hidden">
              {/* Iris background */}
              <div className="absolute inset-2 rounded-full bg-gradient-to-br from-eyeconic-accent to-eyeconic-primary animate-iris-rotate">
                {/* Iris lines */}
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 w-[1px] h-6 bg-eyeconic-dark/30 origin-bottom"
                    style={{
                      transform: `translate(-50%, -100%) rotate(${i * 30}deg)`,
                    }}
                  />
                ))}
              </div>

              {/* Pupil (eye icon) */}
              <svg
                className="relative w-10 h-10 text-eyeconic-dark z-10 animate-pupil-pulse"
                fill="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
              </svg>

              {/* Scanning effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/20 to-transparent animate-scan-eye" />

              {/* Light reflection */}
              <div className="absolute top-2 right-3 w-3 h-3 bg-white/60 rounded-full blur-sm" />
            </div>

            {/* Corner brackets (tech aesthetic) */}
            <div className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-eyeconic-primary animate-bracket-tl" />
            <div className="absolute -top-2 -right-2 w-6 h-6 border-r-2 border-t-2 border-eyeconic-primary animate-bracket-tr" />
            <div className="absolute -bottom-2 -left-2 w-6 h-6 border-l-2 border-b-2 border-eyeconic-primary animate-bracket-bl" />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-r-2 border-b-2 border-eyeconic-primary animate-bracket-br" />
          </div>

          {/* Brand name with glitch effect */}
          <h1 className="text-4xl font-bold mb-2 tracking-tight relative">
            <span className="relative text-white animate-text-glow">
              EYECONIC
            </span>
            <span
              className="absolute inset-0 text-eyeconic-primary/60 animate-glitch-1"
              aria-hidden="true"
            >
              EYECONIC
            </span>
            <span
              className="absolute inset-0 text-eyeconic-light/40 animate-glitch-2"
              aria-hidden="true"
            >
              EYECONIC
            </span>
          </h1>

          <p className="text-eyeconic-light text-sm font-light tracking-wider animate-fade-in font-mono">
            DIGITAL TWIN SOLUTION
          </p>
        </div>

        {/* Auth card with slide-up animation */}
        <div className="bg-card-gradient backdrop-blur-sm rounded-2xl shadow-eyeconic-lg border border-eyeconic-primary/20 p-8 animate-slide-up">
          {/* Card header */}
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-white mb-2">{title}</h2>
            {subtitle && <p className="text-gray-400 text-sm">{subtitle}</p>}
          </div>

          {/* Card content (form) */}
          <div>{children}</div>
        </div>

        {/* Footer with delayed fade-in */}
        <div className="mt-6 text-center animate-fade-in-delayed">
          <p className="text-gray-500 text-xs font-mono">
            IAS TSYP13 Technical Challenge • © 2025
          </p>
        </div>
      </div>
    </div>
  );
}
