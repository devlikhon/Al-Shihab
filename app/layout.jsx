import "./globals.css";

export const metadata = {
  title: "Al Shihab | Used Mitsubishi Pajero Parts in Mussafah, Abu Dhabi",
  description:
    "Genuine used Pajero spare parts (2001–2022, GCC spec): ABS units, differentials, engines, transmissions. Mussafah M-23. Wholesale export available.",
};

export default function Layout({ children }) {
  return (
    <html lang="en" data-theme="shihab" className="scroll-smooth scroll-pt-20">
      <body className="bg-base-100 text-base-content font-sans text-[17px] leading-[1.6]">
        {children}
      </body>
    </html>
  );
}
