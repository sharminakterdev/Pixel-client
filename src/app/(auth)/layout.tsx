import type { ReactNode } from "react";
import Navbar from "../component/shared/navbar";
import Footer from "../component/shared/footer";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
