/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#2563eb', // A strong blue for primary actions
        'brand-accent': '#f59e0b',  // An orange for highlights
        'status-pending': '#fcd34d', // Yellow for pending
        'status-approved': '#22c55e', // Green for approved
        'status-rejected': '#ef4444', // Red for rejected
        'status-processing': '#3b82f6', // Blue for processing
        'status-completed': '#a78bfa', // Purple for completed
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}