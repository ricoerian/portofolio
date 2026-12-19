"use client";

import { useState, useEffect, Suspense } from "react";
import dynamic from "next/dynamic";
import { Profile } from "@/components/Pages/Profile";
import { Projects } from "@/components/Pages/Projects";
import { Certificates } from "@/components/Pages/Certificates";
import { ContactAndSocialMedia } from "@/components/Pages/ContactAndSocialMedia";
import { EditorialPortfolio } from "@/components/Editorial/EditorialPortfolio";
import SpeakiMascot from "@/components/speaki-mascot";
import { FaSkull } from "react-icons/fa";
import { Layers, Sparkles } from "lucide-react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { SecurityWarningModal } from "@/components/Chaos/SecurityWarningModal";

const ChaosOverlay = dynamic(() => import("@/components/Chaos/ChaosOverlay"), {
  ssr: false,
});

type DesignMode = "brutal" | "glass";

function MainContent() {
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "Profile";
  const [showWarning, setShowWarning] = useState(false);
  const [chaosMode, setChaosMode] = useState(false);
  const [designMode, setDesignMode] = useState<DesignMode>("glass");

  useEffect(() => {
    const saved = window.localStorage.getItem("portfolio-design-mode");
    if (saved === "brutal" || saved === "glass") {
      queueMicrotask(() => setDesignMode(saved));
    }
  }, []);

  function toggleDesignMode(next: DesignMode) {
    setDesignMode(next);
    window.localStorage.setItem("portfolio-design-mode", next);
  }

  return (
    <>
      {/* Dual Design Mode Switcher */}
      <div
        role="group"
        aria-label="Design mode switcher"
        className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-zinc-900/15 bg-white/75 p-1 shadow-xl backdrop-blur-xl dark:border-white/20 dark:bg-zinc-900/75"
      >
        <button
          type="button"
          onClick={() => toggleDesignMode("glass")}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
            designMode === "glass"
              ? "bg-zinc-900 text-white shadow-sm dark:bg-white dark:text-zinc-950"
              : "text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
          }`}
        >
          <Sparkles className="size-3.5" />
          Liquid Glass
        </button>
        <button
          type="button"
          onClick={() => toggleDesignMode("brutal")}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
            designMode === "brutal"
              ? "bg-yellow-400 text-black ring-1 ring-black"
              : "text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
          }`}
        >
          <Layers className="size-3.5" />
          Neo-Brutalism
        </button>
      </div>

      {designMode === "glass" ? (
        <EditorialPortfolio />
      ) : (
        <div className="min-h-screen bg-white pb-20 font-mono text-black transition-colors duration-300 dark:bg-zinc-950 dark:text-white">
      
      <div className="fixed inset-0 z-0 opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, currentColor 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      {chaosMode && (
        <ChaosOverlay onReboot={() => setChaosMode(false)} />
      )}

      {showWarning && (
        <SecurityWarningModal 
          onConfirm={() => {
            setShowWarning(false);
            setChaosMode(true);
          }}
          onCancel={() => setShowWarning(false)}
        />
      )}

      <nav className="relative z-10 px-4 py-6 md:px-8 mx-auto">
        <ul className="flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 border-4 border-black dark:border-white p-4 lg:p-6 shadow-[6px_6px_0_0_#000] dark:shadow-[8px_8px_0_0_#fff] bg-white dark:bg-zinc-900 transition-all">
          
          <span className="flex flex-col md:flex-row gap-4 lg:space-x-4 text-center w-full lg:w-auto">
            {[
              { id: "Profile", label: "Profile", color: "bg-blue-500 dark:bg-blue-800", icon: "★" },
              { id: "Projects", label: "Projects", color: "bg-yellow-300 dark:bg-yellow-600", icon: "✦" },
              { id: "Certificates", label: "Certificates", color: "bg-green-500 dark:bg-green-700", icon: "☀" },
              { id: "ContactAndSocialMedia", label: "Contact", color: "bg-pink-400 dark:bg-pink-700", icon: "☎" },
            ].map((item) => (
              <li key={item.id} className="w-full md:w-auto">
                <Link
                  href={item.id === "Profile" ? "/" : `/?tab=${item.id}`}
                  scroll={false}
                  className={`
                    ${item.color} 
                    block border-2 border-black dark:border-white px-6 py-3 font-black text-black dark:text-white text-lg uppercase tracking-tight
                    shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff] transition-all cursor-pointer
                    flex items-center justify-center rounded-md gap-2
                    ${currentTab === item.id 
                      ? "translate-x-[2px] translate-y-[2px] shadow-none ring-2 ring-black dark:ring-white brightness-110" 
                      : "hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0_0_#000]"
                    }
                  `} 
                >
                  {currentTab === item.id && (
                    <span className="text-xl animate-[spin_3s_linear_infinite] inline-block font-bold">
                      {item.icon}
                    </span>
                  )}
                  
                  {item.label}
                  
                  {currentTab === item.id && (
                    <span className="text-xl animate-[spin_3s_linear_infinite_reverse] inline-block font-bold">
                      {item.icon}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </span>

          <li className="w-full lg:w-auto text-center mt-4 lg:mt-0">
            <button
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 border-2 border-black dark:border-white bg-red-600 px-6 py-3 font-black uppercase text-white shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff] hover:bg-red-700 hover:rotate-2 hover:scale-105 active:scale-95 transition-all cursor-pointer tracking-widest rounded-md"
              onClick={() => setShowWarning(true)}
            >
              <FaSkull /> Don&apos;t Click Me
            </button>
          </li>
        </ul>
      </nav>

      <main className="px-4 py-2 md:px-8 md:py-4">
        {currentTab === "Profile" && <Profile />}
        {currentTab === "Projects" && <Projects />}
        {currentTab === "Certificates" && <Certificates />}
        {currentTab === "ContactAndSocialMedia" && <ContactAndSocialMedia />}
      </main>
      <SpeakiMascot />
        </div>
      )}
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white dark:bg-zinc-950"></div>}>
      <MainContent />
    </Suspense>
  );
}