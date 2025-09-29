import { useEffect, useState } from "react";
import { AppHeader } from "./AppHeader";
import { AppSidebar } from "./AppSidebar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout = ({ children }: AppLayoutProps) => {
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem("sidebar-collapsed") === "true";
    } catch {
      return false;
    }
  });

  // persist state
  useEffect(() => {
    try {
      localStorage.setItem("sidebar-collapsed", String(collapsed));
    } catch {}
  }, [collapsed]);

  const [isScrolled, setIsScrolled] = useState(false);

  // Track scroll for header collapse
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      {/* Sticky Header */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <AppHeader isScrolled={isScrolled} />
      </div>

      {/* Layout body */}
      <div className="flex flex-1 pt-16">
        {/* Sidebar */}
        <AppSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

        {/* Main Content */}
        <main
          className={`flex-1 p-6 animate-fade-in transition-all duration-300 ${
            collapsed ? "ml-1" : "ml-1"
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
};
