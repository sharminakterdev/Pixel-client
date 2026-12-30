import type { ReactNode } from "react";
import Navbar from "../component/shared/navbar";
import Footer from "../component/shared/footer";
import AiChat from "../component/shared/ai-chat";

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
      <AiChat />
    </>
  );
}