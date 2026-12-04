/**
 * Chandan Cottage + Alpine Fork
 * Centralized Site Configuration
 * 
 * This file contains all editable site-wide settings.
 * Update these values to change branding, contact info, booking URLs, etc.
 */

export const siteConfig = {
  // Business Information
  business: {
    primary: {
      name: 'Chandan Cottage',
      tagline: 'mountain hospitality',
      description: 'A quiet mountain stay, shaped by warmth, natural textures, and the kind of stillness that makes room for you.',
      phone: '+91 80913 85550',
      email: 'chandancottage111@gmail.com',
    },
    restaurant: {
      name: 'Alpine Fork',
      tagline: 'by Chandan Cottage',
      description: 'A restaurant with its own rhythm: local flavours, slow breakfasts, and mountain warmth served from the cottage.',
      phone1: '62300-95618',
      phone2: '91555-46381',
    }
  },

  // Location Information (for SEO and local business schema)
  location: {
    address: 'V.P.O. Chhiyal, Chandan Cottage, Kanyal Rd, Simsa Village, Manali, Himachal Pradesh 175131',
    city: 'Manali',
    state: 'Himachal Pradesh',
    postalCode: '175131',
    country: 'India',
    googleMapsUrl: '[GOOGLE MAPS LINK]',
    coordinates: {
      latitude: null,
      longitude: null
    }
  },

  // Booking & Contact
  booking: {
    url: '[BOOKING ENGINE URL]',
    method: 'whatsapp', // 'url', 'phone', 'whatsapp', 'email'
    fallbackPhone: '918091385550'
  },

  // SEO Metadata
  seo: {
    siteUrl: 'https://example.com', // Update to actual domain
    siteName: 'Chandan Cottage',
    defaultTitle: 'Chandan Cottage | Stay above the clouds',
    defaultDescription: 'A quiet mountain stay paired with Alpine Fork, a warm local-flavour dining experience.',
    socialImage: '/assets/og-image.jpg', // Should be 1200x630px
    twitterHandle: '@chandancottage', // Optional
    robots: 'index, follow'
  },

  // Social & External Links
  social: {
    instagram: '[INSTAGRAM URL]',
    facebook: '[FACEBOOK URL]',
    twitter: '[TWITTER URL]',
    youtube: '[YOUTUBE URL]'
  },

  // Analytics (add IDs when ready)
  analytics: {
    googleAnalyticsId: null, // 'G-XXXXXXXXXX'
    googleSearchConsoleVerification: null,
    metaPixelId: null, // For Facebook/Meta tracking
  }
};

/**
 * Design Token System
 * All visual constants used throughout the site
 */
export const designTokens = {
  colors: {
    // Primary Brand Colors
    ink: '#182421',           // Deep forest black
    forest: '#173b35',        // Primary brand green
    moss: '#667c62',          // Muted olive green
    
    // Neutral/Background
    cream: '#f3ede2',         // Warm cream (sections)
    ivory: '#fbf9f4',         // Soft ivory (default bg)
    beige: '#eee6d8',         // Alpine Fork warm tone
    
    // Accent Colors
    gold: '#d8b75d',          // Muted gold (Alpine Fork accent)
    rust: '#b26445',          // Terracotta/rust (Alpine Fork primary)
    
    // Utility
    line: 'rgba(24, 36, 33, 0.16)', // Border color
    lineLight: 'rgba(24, 36, 33, 0.08)',
  },

  typography: {
    serif: '"Playfair Display", Georgia, serif',
    sans: '"DM Sans", Arial, sans-serif',
    
    // Heading Sizes (using clamp for fluid sizing)
    h1: 'clamp(2.5rem, 8.5vw, 8.4rem)', // Hero headings
    h2: 'clamp(2.8rem, 5.4vw, 6rem)',   // Section headings
    h3: 'clamp(1.8rem, 3vw, 2.4rem)',   // Subsection headings
    
    // Body Text
    bodyDefault: '15px',
    bodySmall: '13px',
    bodyLarge: '17px',
    
    // Utility
    lineHeight: 1.6,
    letterSpacingDefault: 0,
    letterSpacingSmallcaps: '.14em',
    letterSpacingAccent: '.18em',
    letterSpacingNav: '.14em',
  },

  spacing: {
    // Section Padding (using clamp for responsive scaling)
    sectionPy: 'clamp(90px, 11vw, 150px)',
    sectionPyMobile: 'clamp(60px, 8vw, 85px)',
    
    // Common gaps
    gapLarge: '12vw',
    gapMedium: '8vw',
    gapSmall: '2rem',
    
    // Horizontal padding
    px: '4.5vw',
    pxLarge: '8vw',
    pxMobile: '7vw',
  },

  layout: {
    maxWidth: '1240px',
    headerHeight: '82px',
    headerHeightMobile: '68px',
  },

  transitions: {
    fast: '0.25s',
    normal: '0.6s',
    easing: 'ease'
  },

  breakpoints: {
    mobile: '320px',
    tablet: '768px',
    laptop: '1024px',
    desktop: '1440px',
    mediaQuery: '(max-width: 800px)'
  }
};

/**
 * Navigation Structure
 * Used to generate navigation menus consistently
 */
export const navigation = {
  primary: [
    { label: 'Stay', href: '#stay', section: 'cottage' },
    { label: 'Gallery', href: 'gallery.html', section: 'cottage' },
    { label: 'Experience', href: '#experience', section: 'cottage' },
    { label: 'Alpine Fork', href: 'alpine.html', section: 'restaurant' }
  ],
  
  footer: [
    { label: 'Stay', href: '#stay', section: 'cottage' },
    { label: 'Gallery', href: 'gallery.html', section: 'cottage' },
    { label: 'Alpine Fork', href: 'alpine.html', section: 'restaurant' },
  ]
};
