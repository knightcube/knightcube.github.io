import React from 'react';
import { Link } from 'react-router-dom';

export default function KnightcubeLogo({ isDark = true, className = '' }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-3 group select-none ${className}`}>
      {/* 3D Isometric Cube Icon */}
      <div className="relative w-9 h-9 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full transform group-hover:scale-105 transition-transform duration-300">
          {/* Cube Top Face */}
          <polygon
            points="20,4 35,12.5 20,21 5,12.5"
            fill="#3B82F6"
            className="transition-colors duration-300 group-hover:fill-[#60A5FA]"
          />
          {/* Cube Left Face */}
          <polygon
            points="5,12.5 20,21 20,36 5,27.5"
            fill="#1D4ED8"
            className="transition-colors duration-300 group-hover:fill-[#2563EB]"
          />
          {/* Cube Right Face */}
          <polygon
            points="20,21 35,12.5 35,27.5 20,36"
            fill="#1E40AF"
            className="transition-colors duration-300 group-hover:fill-[#1D4ED8]"
          />
          {/* Neon Edge / Inner Accents */}
          <polyline
            points="5,12.5 20,21 35,12.5"
            stroke="#93C5FD"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line
            x1="20"
            y1="21"
            x2="20"
            y2="36"
            stroke="#60A5FA"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col leading-tight">
        <span className={`font-display font-extrabold tracking-tight text-[17px] ${isDark ? 'text-white' : 'text-[#0f172a]'}`}>
          KNIGHTCUBE
        </span>
        <span className="text-[10px] font-medium tracking-wide text-[#38bdf8]">
          Understand. Build. Share.
        </span>
      </div>
    </Link>
  );
}
