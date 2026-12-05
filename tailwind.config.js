/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        blu: {
          bg: "#060B19", // Fondo principal oscuro
          surface: "#0D1528", // Tarjetas y contenedores
          border: "#1E293B", // Bordes sutiles
          deep: "#1E40AF", // Azul profundo del logo
          cyan: "#06B6D4", // Celeste agua / acento activo
          violet: "#7C3AED", // Violeta energético del logo
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
