import localFont from "next/font/local";

export const clashGrotesk = localFont({
  src: [
    {
      path: "../../public/fonts/ClashGrotesk-Variable.ttf",
      weight: "100 900",
      style: "normal",
    },
  ],

  variable: "--font-clash-grotesk",
  display: "swap",
});
