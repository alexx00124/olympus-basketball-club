import { Brand } from "./Brand";
import { Navbar } from "./Navbar";

export function Header() {
  return (
    <header className="focus-on-dark sticky top-0 z-40 border-b border-white/15 bg-navy/98 text-white">
      <div className="site-container flex min-h-[74px] items-center justify-between gap-4 lg:min-h-[82px]">
        <Brand />
        <Navbar />
      </div>
    </header>
  );
}
