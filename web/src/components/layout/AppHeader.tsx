import { BarChart3, BookOpen, History, Image, Map, Menu, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { useMapApp } from "../../app/MapAppProvider";
import { paths } from "../../app/paths";
import { cn } from "../ui/cn";

const TABS = [
  { to: paths.map, label: "Mapa", icon: Map },
  { to: paths.geotiff, label: "GeoTIFF", icon: Image },
  { to: paths.results, label: "Resultados", icon: BarChart3 },
  { to: paths.history, label: "Historial", icon: History },
  { to: paths.docs, label: "Docs", icon: BookOpen },
] as const;

export default function AppHeader() {
  const { setPanelOpen } = useMapApp();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const media = window.matchMedia("(min-width: 640px)");
    const onWide = () => {
      if (media.matches) setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    media.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onWide);
    };
  }, [open]);

  const go = () => {
    setOpen(false);
    setPanelOpen(true);
  };

  return (
    <header className="sticky top-0 z-[800] flex h-[64px] min-h-[64px] items-center gap-6 border-b border-line bg-paper px-6 min-[640px]:h-[72px] min-[640px]:min-h-[72px] max-lg:gap-5 max-lg:px-5 lg:h-[64px] lg:min-h-[64px] max-sm:gap-3 max-sm:px-4">
      <NavLink
        to={paths.map}
        className="flex items-center gap-3 border-r border-line-strong pr-6 text-[22px] font-semibold leading-none tracking-[-0.04em] no-underline max-lg:pr-5 max-lg:text-[28px] max-sm:gap-2 max-sm:border-0 max-sm:pr-0 max-sm:text-2xl"
        onClick={go}
      >
        <span className="flex size-8">
          <img src="/icons/tune_icon.png" alt="" width={32} height={32} />
        </span>
        Tune
      </NavLink>
      <nav
        className="hidden min-w-0 flex-1 items-center gap-1 sm:flex"
        aria-label="Navegación principal"
      >
        {TABS.slice(0, 4).map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            onClick={go}
            className={({ isActive }) =>
              cn(
                "cursor-pointer rounded-none border-0 px-3.5 py-2.5 text-sm text-ink no-underline",
                "max-lg:px-4 max-lg:py-3",
                isActive
                  ? "bg-accent-soft font-semibold"
                  : "bg-transparent font-normal",
              )
            }
          >
            {tab.label}
          </NavLink>
        ))}
        <NavLink
          to={paths.docs}
          onClick={go}
          className={({ isActive }) =>
            cn(
              "ml-auto cursor-pointer rounded-none border-0 px-3.5 py-2.5 text-sm text-ink no-underline",
              "max-lg:px-4 max-lg:py-3",
              isActive
                ? "bg-accent-soft font-semibold"
                : "bg-transparent font-normal text-fg-muted",
            )
          }
        >
          Docs
        </NavLink>
      </nav>
      <button
        type="button"
        className="ml-auto inline-flex size-[44px] cursor-pointer items-center justify-center rounded-none border border-line bg-paper p-0 text-ink sm:hidden"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      {open ? (
        <nav
          id={menuId}
          className="tune-menu fixed inset-x-0 bottom-0 top-[64px] z-[790] flex flex-col bg-paper px-4 pt-2 sm:hidden"
          aria-label="Navegación principal"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.to}
                to={tab.to}
                onClick={go}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-[56px] items-center gap-3 border-b border-line px-2 text-[18px] font-medium tracking-[-0.02em] text-ink no-underline",
                    isActive ? "bg-accent-soft" : "bg-transparent",
                  )
                }
              >
                <Icon size={22} aria-hidden />
                {tab.label}
              </NavLink>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
}
