import type { ReactNode } from "react";
import { BackgroundMusicProvider } from "@/components/providers/BackgroundMusicProvider";
import MusicToggle from "@/components/ui/MusicToggle";

interface SiteLayoutProps {
  children: ReactNode;
}

export default function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="site-layout min-h-screen bg-warm-ivory overflow-x-hidden">
      <BackgroundMusicProvider>
        {children}
        <MusicToggle />
      </BackgroundMusicProvider>
    </div>
  );
}
