"use client";

import { useState } from "react";

export default function ThemeToggle() {
    const [isDark, setIsDark] = useState(false);

    const handleThemeToggle = () => {
        setIsDark((v) => !v);

        // YOUR FUNCTION HERE
        // e.g. document.documentElement.classList.toggle("dark");
    };

    return (
        <>
            <style>{`
        .theme-toggle-wrap {
          position: fixed;
          top: 85px;
          right: 32px;
          z-index: 1100;
        }

        .toggle-track {
          position: relative;
          width: 64px;
          height: 34px;
          border-radius: 17px;
          cursor: pointer;
          border: 2px;
          border-color: #212121ff;
          padding: 0;
          background: transparent;
          overflow: hidden;
          transition: background 0.4s ease;
        }
        .toggle-track.day   { background: #8f55bb; }
        .toggle-track.night { background: #2a2a75ff; }

        .toggle-track-stars {
          position: absolute;
          inset: 0;
          transition: opacity 0.35s ease;
        }
        .toggle-track.day .toggle-track-stars  { opacity: 0; }
        .toggle-track.night .toggle-track-stars { opacity: 1; }

        .toggle-track-clouds {
          position: absolute;
          inset: 0;
          transition: opacity 0.35s ease;
        }
        .toggle-track.night .toggle-track-clouds { opacity: 0; }
        .toggle-track.day   .toggle-track-clouds  { opacity: 1; }

        .toggle-thumb {
          position: absolute;
          top: 5px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          transition: transform 0.38s cubic-bezier(0.4,0,0.2,1), background 0.4s ease;
        }
        .toggle-track.day   .toggle-thumb { transform: translateX(5px);  background: #ffe5a8ff; }
        .toggle-track.night .toggle-thumb { transform: translateX(35px); background: #d0d6e0; }

        .toggle-thumb::before,
        .toggle-thumb::after {
          content: '';
          position: absolute;
          border-radius: 50%;
          background: rgba(0,0,0,0.13);
          transition: opacity 0.3s ease;
        }
        .toggle-thumb::before { width: 7px;  height: 7px;  top: 4px;  left: 4px; }
        .toggle-thumb::after  { width: 4px;  height: 4px;  top: 13px; left: 13px; }

        .toggle-track.day   .toggle-thumb::before,
        .toggle-track.day   .toggle-thumb::after  { opacity: 0; }
        .toggle-track.night .toggle-thumb::before,
        .toggle-track.night .toggle-thumb::after  { opacity: 1; }
      `}</style>

            <div className="theme-toggle-wrap">
                <button
                    className={`toggle-track ${isDark ? "night" : "day"}`}
                    onClick={handleThemeToggle}
                    aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                    aria-pressed={isDark}
                >
                    <svg className="toggle-track-stars" viewBox="0 0 64 34" fill="none">
                        <circle cx="12" cy="9" r="1.1" fill="white" opacity="0.9" />
                        <circle cx="22" cy="16" r="1.3" fill="white" opacity="0.7" />
                        <circle cx="34" cy="7" r="1" fill="white" opacity="0.8" />
                        <circle cx="44" cy="20" r="1.1" fill="white" opacity="0.6" />
                        <circle cx="16" cy="24" r="0.9" fill="white" opacity="0.7" />
                        <circle cx="28" cy="23" r="1" fill="white" opacity="0.5" />
                    </svg>

                    <div className="toggle-thumb" />
                </button>
            </div>
        </>
    );
}