tailwind.config = {
    theme: {
        extend: {
            colors: {
                dark: '#000814',
                light: '#f8f9fa',
                accent: '#ffc300',
                grad1: '#3a0ca3',
                grad2: '#560bad'
            },
            fontFamily: {
                heading: ['Playfair Display', 'serif'],
                sans: ['Poppins', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-brand': 'linear-gradient(135deg, #3a0ca3 0%, #560bad 100%)',
                'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
            }
        }
    }
}
