module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./src/**/*.{html,js,jsx,ts,tsx}",
    "./components/**/*.{html,js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Ocean Depth Palette
        primary: {
          DEFAULT: "#2E86AB", // Deep ocean blue for trust and reliability
          50: "#EBF5F9", // Very light blue
          100: "#D1E9F2", // Light blue
          200: "#A3D3E5", // Medium light blue
          300: "#75BDD8", // Medium blue
          400: "#47A7CB", // Medium dark blue
          500: "#2E86AB", // Primary blue
          600: "#256B89", // Darker blue
          700: "#1C5067", // Dark blue
          800: "#133545", // Very dark blue
          900: "#0A1A23", // Deepest blue
        },
        // Secondary Colors
        secondary: {
          DEFAULT: "#1A5F7A", // Darker blue for depth and sophistication
          50: "#E8F2F5", // Very light secondary
          100: "#D1E5EB", // Light secondary
          200: "#A3CBD7", // Medium light secondary
          300: "#75B1C3", // Medium secondary
          400: "#4797AF", // Medium dark secondary
          500: "#1A5F7A", // Secondary blue
          600: "#154C62", // Darker secondary
          700: "#103949", // Dark secondary
          800: "#0B2631", // Very dark secondary
          900: "#051318", // Deepest secondary
        },
        // Accent Colors
        accent: {
          DEFAULT: "#F18F01", // Warm coral for energy and action
          50: "#FEF7E6", // Very light coral
          100: "#FDEFCD", // Light coral
          200: "#FBDF9B", // Medium light coral
          300: "#F9CF69", // Medium coral
          400: "#F7BF37", // Medium dark coral
          500: "#F18F01", // Primary coral
          600: "#C17301", // Darker coral
          700: "#915701", // Dark coral
          800: "#613B01", // Very dark coral
          900: "#301E00", // Deepest coral
        },
        // Background Colors
        background: "#FEFEFE", // Clean canvas for content clarity
        surface: "#F8F9FA", // Subtle card backgrounds and sections
        // Text Colors
        text: {
          primary: "#1A1A1A", // High contrast for extended reading
          secondary: "#6B7280", // Clear hierarchy without harshness
        },
        // Status Colors
        success: {
          DEFAULT: "#10B981", // Natural green for positive confirmation
          50: "#ECFDF5", // Very light green
          100: "#D1FAE5", // Light green
          200: "#A7F3D0", // Medium light green
          300: "#6EE7B7", // Medium green
          400: "#34D399", // Medium dark green
          500: "#10B981", // Primary green
          600: "#059669", // Darker green
          700: "#047857", // Dark green
          800: "#065F46", // Very dark green
          900: "#064E3B", // Deepest green
        },
        warning: {
          DEFAULT: "#F59E0B", // Friendly amber for helpful alerts
          50: "#FFFBEB", // Very light amber
          100: "#FEF3C7", // Light amber
          200: "#FDE68A", // Medium light amber
          300: "#FCD34D", // Medium amber
          400: "#FBBF24", // Medium dark amber
          500: "#F59E0B", // Primary amber
          600: "#D97706", // Darker amber
          700: "#B45309", // Dark amber
          800: "#92400E", // Very dark amber
          900: "#78350F", // Deepest amber
        },
        error: {
          DEFAULT: "#EF4444", // Clear red for necessary corrections
          50: "#FEF2F2", // Very light red
          100: "#FEE2E2", // Light red
          200: "#FECACA", // Medium light red
          300: "#FCA5A5", // Medium red
          400: "#F87171", // Medium dark red
          500: "#EF4444", // Primary red
          600: "#DC2626", // Darker red
          700: "#B91C1C", // Dark red
          800: "#991B1B", // Very dark red
          900: "#7F1D1D", // Deepest red
        },
        // Border Colors
        border: {
          DEFAULT: "#E5E7EB", // Minimal borders for form inputs
          light: "#F3F4F6", // Lighter border variant
        },
        // Gray Scale (for compatibility)
        gray: {
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        accent: ['Playfair Display', 'serif'],
        playfair: ['Playfair Display', 'serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
      boxShadow: {
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'base': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'md': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        'lg': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        'xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'custom': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'custom-lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}