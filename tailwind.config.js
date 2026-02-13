/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",
        "./pages/**/*.html",
        "./resources/**/*.blade.php",
        "./resources/**/*.js",
        "./resources/**/*.vue",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class', // or 'media'
    theme: {
        extend: {
            colors: {
                // ==========================================
                // Primary - Navy Blue (RAC Brand Color)
                // ==========================================
                primary: {
                    50: '#EFF6FF',
                    100: '#DBEAFE',
                    200: '#BFDBFE',
                    300: '#93C5FD',
                    400: '#60A5FA',
                    500: '#1E3A5F',  // Main Brand Color
                    600: '#152B45',
                    700: '#0F1F35',
                    800: '#0A1525',
                    900: '#050B15',
                    DEFAULT: '#1E3A5F',
                },

                // ==========================================
                // Secondary - Petrol Teal
                // ==========================================
                secondary: {
                    50: '#F0FDFA',
                    100: '#CCFBF1',
                    200: '#99F6E4',
                    300: '#5EEAD4',
                    400: '#2DD4BF',
                    500: '#008B8B',  // Main Teal Color
                    600: '#006666',
                    700: '#004D4D',
                    800: '#003333',
                    900: '#001A1A',
                    DEFAULT: '#008B8B',
                },

                // ==========================================
                // Accent Colors
                // ==========================================
                accent: {
                    cyan: '#00CED1',
                    orange: '#FF6B35',
                    DEFAULT: '#00CED1',
                },

                // ==========================================
                // Semantic Colors
                // ==========================================
                success: {
                    light: '#10B981',
                    DEFAULT: '#059669',
                    dark: '#047857',
                },
                warning: {
                    light: '#FBBF24',
                    DEFAULT: '#F59E0B',
                    dark: '#D97706',
                },
                danger: {
                    light: '#EF4444',
                    DEFAULT: '#DC2626',
                    dark: '#B91C1C',
                },
                error: {
                    light: '#EF4444',
                    DEFAULT: '#DC2626',
                    dark: '#B91C1C',
                },
                info: {
                    light: '#60A5FA',
                    DEFAULT: '#3B82F6',
                    dark: '#2563EB',
                },

                // ==========================================
                // Grays & Neutrals
                // ==========================================
                gray: {
                    50: '#F9FAFB',
                    100: '#F3F4F6',
                    200: '#E5E7EB',
                    300: '#D1D5DB',
                    400: '#9CA3AF',
                    500: '#6B7280',
                    600: '#4B5563',
                    700: '#374151',
                    800: '#1F2937',
                    900: '#111827',
                },
            },

            // ==========================================
            // Background Images & Gradients
            // ==========================================
            backgroundImage: {
                'gradient-primary': 'linear-gradient(135deg, #1E3A5F 0%, #2C5282 100%)',
                'gradient-secondary': 'linear-gradient(135deg, #008B8B 0%, #20B2AA 100%)',
                'gradient-accent': 'linear-gradient(135deg, #00CED1 0%, #20B2AA 100%)',
                'gradient-hero': 'linear-gradient(135deg, rgba(30, 58, 95, 0.95) 0%, rgba(44, 82, 130, 0.9) 100%)',
                'gradient-overlay': 'linear-gradient(135deg, rgba(30, 58, 95, 0.9) 0%, rgba(0, 139, 139, 0.8) 100%)',
                'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },

            // ==========================================
            // Box Shadows
            // ==========================================
            boxShadow: {
                'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                'sm': '0 2px 4px rgba(30, 58, 95, 0.1)',
                'DEFAULT': '0 4px 12px rgba(30, 58, 95, 0.15)',
                'md': '0 4px 12px rgba(30, 58, 95, 0.15)',
                'lg': '0 8px 24px rgba(30, 58, 95, 0.2)',
                'xl': '0 12px 32px rgba(30, 58, 95, 0.25)',
                '2xl': '0 20px 50px rgba(30, 58, 95, 0.3)',
                'inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
                'primary': '0 4px 12px rgba(30, 58, 95, 0.15)',
                'primary-lg': '0 8px 24px rgba(30, 58, 95, 0.2)',
                'secondary': '0 4px 12px rgba(0, 139, 139, 0.15)',
                'secondary-lg': '0 8px 24px rgba(0, 139, 139, 0.2)',
                'hover': '0 12px 32px rgba(0, 139, 139, 0.25)',
                'none': 'none',
            },

            // ==========================================
            // Font Family
            // ==========================================
            fontFamily: {
                sans: ['Tajawal', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
                arabic: ['Tajawal', 'sans-serif'],
                display: ['Tajawal', 'Inter', 'sans-serif'],
                body: ['Tajawal', 'Inter', 'sans-serif'],
            },

            // ==========================================
            // Font Sizes
            // ==========================================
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

            // ==========================================
            // Border Radius
            // ==========================================
            borderRadius: {
                'none': '0',
                'sm': '4px',
                'DEFAULT': '8px',
                'md': '8px',
                'lg': '12px',
                'xl': '16px',
                '2xl': '20px',
                '3xl': '24px',
                'full': '9999px',
            },

            // ==========================================
            // Spacing (8px base system)
            // ==========================================
            spacing: {
                '0': '0',
                '1': '0.25rem',   // 4px
                '2': '0.5rem',    // 8px
                '3': '0.75rem',   // 12px
                '4': '1rem',      // 16px
                '5': '1.25rem',   // 20px
                '6': '1.5rem',    // 24px
                '7': '1.75rem',   // 28px
                '8': '2rem',      // 32px
                '9': '2.25rem',   // 36px
                '10': '2.5rem',   // 40px
                '11': '2.75rem',  // 44px
                '12': '3rem',     // 48px
                '14': '3.5rem',   // 56px
                '16': '4rem',     // 64px
                '20': '5rem',     // 80px
                '24': '6rem',     // 96px
                '28': '7rem',     // 112px
                '32': '8rem',     // 128px
                '36': '9rem',     // 144px
                '40': '10rem',    // 160px
                '44': '11rem',    // 176px
                '48': '12rem',    // 192px
                '52': '13rem',    // 208px
                '56': '14rem',    // 224px
                '60': '15rem',    // 240px
                '64': '16rem',    // 256px
                '72': '18rem',    // 288px
                '80': '20rem',    // 320px
                '96': '24rem',    // 384px
            },

            // ==========================================
            // Transitions & Animations
            // ==========================================
            transitionDuration: {
                '75': '75ms',
                '100': '100ms',
                '150': '150ms',
                '200': '200ms',
                '300': '300ms',
                '500': '500ms',
                '700': '700ms',
                '1000': '1000ms',
            },

            transitionTimingFunction: {
                'bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
            },

            // ==========================================
            // Keyframes & Animations
            // ==========================================
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeInDown: {
                    '0%': { opacity: '0', transform: 'translateY(-30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideInLeft: {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(0)' },
                },
                slideInRight: {
                    '0%': { transform: 'translateX(100%)' },
                    '100%': { transform: 'translateX(0)' },
                },
                pulse: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.5' },
                },
                bounce: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                float: {
                    '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
                    '25%': { transform: 'translate(30px, -30px) rotate(90deg)' },
                    '50%': { transform: 'translate(-20px, 20px) rotate(180deg)' },
                    '75%': { transform: 'translate(20px, 30px) rotate(270deg)' },
                },
                rotate: {
                    '0%': { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' },
                },
            },

            animation: {
                'fade-in': 'fadeIn 0.5s ease-in-out',
                'fade-in-up': 'fadeInUp 0.8s ease-out',
                'fade-in-down': 'fadeInDown 0.8s ease-out',
                'slide-in-left': 'slideInLeft 0.5s ease-out',
                'slide-in-right': 'slideInRight 0.5s ease-out',
                'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'bounce': 'bounce 2s infinite',
                'float': 'float 20s infinite ease-in-out',
                'rotate': 'rotate 20s linear infinite',
            },

            // ==========================================
            // Z-Index
            // ==========================================
            zIndex: {
                '0': '0',
                '10': '10',
                '20': '20',
                '30': '30',
                '40': '40',
                '50': '50',
                'auto': 'auto',
                'dropdown': '1000',
                'sticky': '1020',
                'fixed': '1030',
                'modal-backdrop': '1040',
                'modal': '1050',
                'popover': '1060',
                'tooltip': '1070',
            },
        },
    },

    // ==========================================
    // Plugins
    // ==========================================
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/typography'),
        require('@tailwindcss/aspect-ratio'),
    ],
}
