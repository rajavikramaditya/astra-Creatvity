import "@fontsource-variable/inter";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "./globals.css";
import { Shop } from "./shop";
export const metadata = {
  title: {
    default: "AFTER ALL — Beauty in Every Dimension",
    template: "%s | AFTER ALL",
  },
  description:
    "Explore the AFTER ALL evening ritual, from First Light Cleanser Bar to Second Skin Serum and Night Fall Barrier Repair Night Cream.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Shop>{children}</Shop>
      </body>
    </html>
  );
}
