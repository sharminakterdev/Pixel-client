import type { ReactNode } from "react";
import Navbar from "../component/shared/navbar";
import Footer from "../component/shared/footer";

export default function PublicLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}