import forms from '@tailwindcss/forms'; 

/** @type {import('tailwindcss').Config} */
export default { 
  content: [
    "./index.html", 
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'otica-red': '#FF0000',
        
        
        
        'otica-gray': { 
          DEFAULT: '#F8F8F8',
          dark: '#333333', 
        },
        
        'medium': '#6B7280',
        'footer': '#0B0B0B',
        'otica-blue': '#3A5FCD',
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [
    forms, 
  ],
}