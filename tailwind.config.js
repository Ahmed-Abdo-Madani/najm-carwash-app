export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#192341',
        background: '#FFFFFF',
        'ios-gray': '#F2F2F7',
      },
      borderRadius: {
        'ios': '10px',
        'ios-card': '12px',
      },
      boxShadow: {
        'ios': '0 0 10px rgba(0,0,0,0.05)',
      },
    },
  },
}
