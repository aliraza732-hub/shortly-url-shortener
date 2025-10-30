// src/styles/theme.js

const theme = {
  colors: {
    // 🌈 Primary Colors
    primary: {
      blue400: 'hsl(180, 66%, 49%)',
      purple950: 'hsl(257, 27%, 26%)',
    },

    // 🔸 Secondary Color
    secondary: {
      red400: 'hsl(0, 87%, 67%)',
    },

    // ⚪ Neutral Colors
    neutral: {
      gray400: 'hsl(0, 0%, 75%)',
      gray500: 'hsl(257, 7%, 63%)',
      gray900: 'hsl(255, 11%, 22%)',
      gray950: 'hsl(260, 8%, 14%)',
    },
  },

  // 🧱 Typography
  fonts: {
    primary: `'Poppins', sans-serif`,
  },

  // 📱 Breakpoints (optional, but recommended)
  breakpoints: {
    mobile: '375px',
    tablet: '768px',
    desktop: '1024px',
  },
};

export default theme;
