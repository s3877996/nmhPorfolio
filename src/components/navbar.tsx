"use client";
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FileDown, Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navItems = [
  { name: "Experience", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Achievements", href: "/achievements" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-[100] w-full bg-white/95 backdrop-blur-sm font-sans shadow-[rgba(14,15,12,0.08)_0px_1px_0px_0px]">
      <div className="mx-auto flex h-16 sm:h-20 items-center justify-between px-4 sm:px-6 max-w-[1440px]">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#9fe870] flex items-center justify-center font-[900] text-[10px] sm:text-[12px] text-[#163300] transition-transform group-hover:scale-110 active:scale-90">
            MH
          </div>
          <span className="font-[900] text-base sm:text-xl tracking-tighter text-[#0e0f0c] uppercase leading-none">
            Minh Hien
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-2 text-[13px] font-semibold tracking-tight transition-all rounded-full border-2 border-transparent",
                  isActive
                    ? "bg-[#e2f6d5] text-[#163300]"
                    : "text-[#454745] hover:bg-[#163300]/5 hover:text-[#0e0f0c]"
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden lg:flex items-center gap-2">
          <Button
            asChild
            variant="ghost"
            className="text-[#0e0f0c] font-bold text-sm hover:bg-[#163300]/5 rounded-full h-10 px-5 transition-transform hover:scale-105 active:scale-95 shadow-none"
          >
            <a href="/CV_BUSINESS ANALYST_ NGUYEN MINH HIEN.pdf" download>
              <FileDown className="mr-1.5 h-4 w-4 text-[#9fe870]" />
              CV
            </a>
          </Button>
          <Button
            asChild
            className="bg-[#9fe870] hover:bg-[#9fe870] text-[#163300] rounded-full font-[900] text-sm px-6 h-10 transition-transform hover:scale-105 active:scale-95 shadow-none border-none"
          >
            <Link href="/contact">Get in touch</Link>
          </Button>
        </div>

        {/* MOBILE RIGHT: CV icon + Hamburger */}
        <div className="lg:hidden flex items-center gap-1">
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="text-[#0e0f0c] hover:bg-[#9fe870]/20 rounded-full w-10 h-10"
          >
            <a href="/CV_BUSINESS ANALYST_ NGUYEN MINH HIEN.pdf" download aria-label="Download CV">
              <FileDown className="h-5 w-5" />
            </a>
          </Button>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-[#0e0f0c] hover:bg-[#9fe870]/20 rounded-full w-10 h-10"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5 stroke-[2.5]" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-full max-w-full sm:max-w-sm p-0 border-none bg-white"
            >
              <div className="flex flex-col h-full">

                {/* Sheet Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
                  <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2.5"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#9fe870] flex items-center justify-center font-[900] text-[10px] text-[#163300]">
                      MH
                    </div>
                    <span className="font-[900] text-base text-[#0e0f0c] uppercase tracking-tighter">
                      Minh Hien
                    </span>
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsOpen(false)}
                    className="rounded-full w-9 h-9 hover:bg-slate-100"
                  >
                    <X className="h-5 w-5 stroke-[2.5]" />
                  </Button>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
                  {navItems.map((item) => {
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/" && pathname.startsWith(item.href));
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex w-full items-center px-5 py-4 text-2xl font-[900] transition-all rounded-2xl uppercase tracking-tighter leading-none",
                          isActive
                            ? "bg-[#9fe870] text-[#163300]"
                            : "text-[#0e0f0c] hover:bg-slate-50 active:bg-[#e2f6d5]"
                        )}
                      >
                        {item.name}
                      </Link>
                    );
                  })}
                </nav>

                {/* Sheet Footer */}
                <div className="px-4 pb-8 pt-4 space-y-3 border-t border-slate-100">
                  <Button
                    asChild
                    className="w-full bg-[#9fe870] h-14 rounded-2xl text-base font-[900] text-[#163300] shadow-none uppercase tracking-tight active:scale-95 transition-transform"
                  >
                    <Link href="/contact" onClick={() => setIsOpen(false)}>
                      Get in touch
                    </Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="w-full h-11 rounded-2xl text-sm font-bold text-[#0e0f0c] border-slate-200 shadow-none"
                  >
                    <a href="/CV_BUSINESS ANALYST_ NGUYEN MINH HIEN.pdf" download>
                      <FileDown className="mr-2 h-4 w-4 text-[#9fe870]" />
                      Download CV
                    </a>
                  </Button>
                  <p className="text-center text-[11px] font-bold text-[#868685] uppercase tracking-widest pt-1">
                    Ho Chi Minh City, Vietnam
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}