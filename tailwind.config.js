// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       colors:{
//         primary:"red",
//         secondary:"blue"
//       },
//       container:{
//         center:true,
//         padding:{
//           DEFAULT:"1rem",
//           m:"0.5rem",
//           sm:"2rem",
//           md:"4rem",
//           lg:"8rem",
//           xl:"16rem"
//         }
//       }
//     },
//   },
//   plugins: [],
// }

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        primary:"#ff8901",
        secondary:"#fb923c"
      },
      container:{
        center:true,
          padding:{
            DEFAULT:"1rem",
            m:"0.5rem",
            sm:"2rem",
            lg:"4rem",
            xl:"5rem",
            "2xl":"8rem",
            "4xl":"11rem"
          }
        
      }
    },
  },
  plugins: [],
}

