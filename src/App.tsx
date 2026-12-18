import React, { useEffect, useState } from "react";
import LenisProvider, { scrollToSection } from "@/components/LenisProvider";
import { CustomProjectCursor, PageIntroProvider } from "@/components/MotionPrimitives";
import NavbarAndOverlays from "@/components/NavbarAndOverlays";
import Footer from "@/components/Footer";
import AvoraHomePage from "@/pages/HomePage";
import AboutAvoraPage from "@/pages/AboutPage";

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  const navigate = (target: string) => {
    const [rawPath, hash] = target.split("#");
    const nextPath = rawPath && rawPath.startsWith("/") ? rawPath : "/";
    const fullUrl = hash ? `${nextPath}#${hash}` : nextPath;

    window.history.pushState({}, "", fullUrl);
    setCurrentPath(nextPath);

    if (hash) {
      setTimeout(() => scrollToSection(hash), 80);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || "/");
    };
    const handleCustomNavigate = (ev: Event) => {
      const detail = (ev as CustomEvent<string>).detail;
      if (typeof detail === "string") navigate(detail);
    };
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("avora-navigate", handleCustomNavigate);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("avora-navigate", handleCustomNavigate);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash && currentPath === "/") {
      const id = window.location.hash.replace("#", "");
      if (id) setTimeout(() => scrollToSection(id), 120);
    }
  }, [currentPath]);

  const isAbout = currentPath.startsWith("/about");

  return (
    <PageIntroProvider isHome={!isAbout}>
      <LenisProvider>
        <CustomProjectCursor />
        <NavbarAndOverlays currentPath={currentPath} onNavigate={navigate} />
        {isAbout ? <AboutAvoraPage /> : <AvoraHomePage />}
        <Footer currentPath={currentPath} onNavigate={navigate} />
      </LenisProvider>
    </PageIntroProvider>
  );
};

export default App;
