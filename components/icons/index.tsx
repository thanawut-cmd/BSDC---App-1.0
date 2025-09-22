import React from 'react';

export const ArrowLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

export const HeadsetIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.27A9.994 9.994 0 0112 21c-5.523 0-10-4.477-10-10S6.477 1 12 1s10 4.477 10 10c0 1.838-.495 3.565-1.35 5.03M18 18.27v-3.235a3.987 3.987 0 00-1.05-2.738M18 18.27h-3" />
    <path d="M15 9a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

export const MoreHorizontalIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h.01M12 12h.01M19 12h.01" />
  </svg>
);

export const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

export const ThumbsUpIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4 11h-2.22l.59-3.23c.04-.22-.04-.45-.2-.61l-.25-.25c-.2-.2-.51-.2-.71 0l-1.41 1.41L10.2 13H7c-.55 0-1-.45-1-1V8c0-.55.45-1 1-1h4.59l2.7-2.7c.2-.2.51-.2.71 0l.7.7c.2.2.2.51 0 .71L14.12 7H17c.55 0 1 .45 1 1v4c0 .55-.45 1-1 1z" />
    </svg>
);

export const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);


export const GridIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM9.5 14.5v-5h5v5h-5zm0-6.5h5v5h-5v-5zm-1.5 6.5v-5h-5v5h5zm6.5-6.5h5v5h-5v-5z" transform="scale(0.8) translate(3,3)" />
    <circle cx="6.5" cy="6.5" r="1.5" />
    <circle cx="11.5" cy="6.5" r="1.5" />
    <circle cx="16.5" cy="6.5" r="1.5" />
    <circle cx="6.5" cy="11.5" r="1.5" />
    <circle cx="11.5" cy="11.5" r="1.5" />
    <circle cx="16.5" cy="11.5" r="1.5" />
    <circle cx="6.5" cy="16.5" r="1.5" />
    <circle cx="11.5" cy="16.5" r="1.5" />
    <circle cx="16.5" cy="16.5" r="1.5" />
  </svg>
);

export const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

export const AwardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

export const MessageCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);

export const VideoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

export const AcneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" fill="white" stroke="#E5E7EB" strokeWidth="2" />
      <path d="M60,30 A20,20 0,0,1 40,60" fill="none" stroke="#F87171" strokeWidth="3"/>
      <circle cx="45" cy="45" r="4" fill="#F87171"/>
      <circle cx="65" cy="55" r="3" fill="#FCA5A5"/>
      <circle cx="55" cy="35" r="2" fill="#FCA5A5"/>
      <circle cx="70" cy="40" r="2.5" fill="#F87171"/>
      <path d="M75,25 l15,15" stroke="#F87171" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="82.5" cy="32.5" r="10" fill="none" stroke="#F87171" strokeWidth="3"/>
    </svg>
);

export const WeightIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="white" stroke="#E5E7EB" strokeWidth="2"/>
        <path d="M50 30 C 65 30, 75 45, 75 55 C 75 75, 60 90, 50 90 C 40 90, 25 75, 25 55 C 25 45, 35 30, 50 30 Z" fill="#E0F2F1"/>
        <path d="M30 55 L 70 55" stroke="#4DB6AC" strokeWidth="4" strokeLinecap="round"/>
        <path d="M35 50 L 65 60" stroke="#EF5350" strokeWidth="3" strokeLinecap="round"/>
        <path d="M35 60 L 65 50" stroke="#EF5350" strokeWidth="3" strokeLinecap="round"/>
        <path d="M50 20 L 50 30" stroke="#4DB6AC" strokeWidth="3" strokeLinecap="round"/>
        <polygon points="40,25 60,25 50,15" fill="#FBBF24"/>
    </svg>
);

export const HairIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="white" stroke="#E5E7EB" strokeWidth="2"/>
        <path d="M30 80 C 30 60, 70 60, 70 80" fill="#FEE2E2" stroke="#FECACA" strokeWidth="2"/>
        <path d="M40 70 Q 42 50, 45 70" stroke="#713F12" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M50 70 Q 52 50, 55 70" stroke="#713F12" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M60 70 Q 62 50, 65 70" stroke="#713F12" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <circle cx="45" cy="45" r="2" fill="#EF4444"/>
        <circle cx="55" cy="45" r="2" fill="#EF4444"/>
    </svg>
);

export const AestheticsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="48" fill="white" stroke="#E5E7EB" strokeWidth="2"/>
        <circle cx="50" cy="50" r="20" fill="#FEF3C7"/>
        <circle cx="42" cy="45" r="3" fill="#374151"/>
        <circle cx="58" cy="45" r="3" fill="#374151"/>
        <path d="M45 58 A 5 5 0 0 0 55 58" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round"/>
        <path d="M30,30 L 35,35" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round"/>
        <path d="M70,30 L 65,35" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round"/>
        <path d="M70,70 L 65,65" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round"/>
        <path d="M30,70 L 35,65" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round"/>
        <path d="M42,25 L 45,30" stroke="#34D399" strokeWidth="3" strokeLinecap="round"/>
        <path d="M58,75 L 55,70" stroke="#34D399" strokeWidth="3" strokeLinecap="round"/>
    </svg>
);

export const NotificationIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

export const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zM17 13h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
  </svg>
);

export const ClinicIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m-1 4h1m5-4h1m-1 4h1m-5-4h-1v2h1v-2zm5 0h-1v2h1v-2z" />
  </svg>
);

export const UserCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);