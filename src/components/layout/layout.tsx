import { Header } from "../header";
import { Footer } from "../footer";

type LayoutProps = {
  children: React.ReactNode;
};

export function Layout({ children }: LayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col dark">
      <Header />
      <main className="mb-12 flex-1 flex flex-col">{children}</main>
      <Footer />
    </div>
  );
}
