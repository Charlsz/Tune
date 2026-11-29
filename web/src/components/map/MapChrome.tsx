import {
  Layers,
  Maximize,
  Minimize,
  PanelLeft,
  RectangleHorizontal,
} from "lucide-react";
import { useNavigate } from "react-router";
import { useMapApp } from "../../app/MapAppProvider";
import { paths } from "../../app/paths";
import { aoiHeadline, formatAoiCaption, formatAoiKm2 } from "../../domain/aoi";
import { cn } from "../ui/cn";
import MapLegend from "./MapLegend";
import MapStatusBanner from "./MapStatusBanner";
import MapView from "./MapView";
import "./leaflet.css";

export default function MapChrome() {
  const {
    state,
    provider,
    drawing,
    setArea,
    setError,
    panelOpen,
    setPanelOpen,
    fullscreen,
    toggleFullscreen,
    patch,
    maxSideKm,
    finderOpen,
  } = useMapApp();
  const navigate = useNavigate();

  const headline = aoiHeadline(state.label, state.aoi);
  const km2 = formatAoiKm2(state.aoi);
  const mapCaption = `${headline} · ${km2}`;
  const viewingActive =
    Boolean(state.result) &&
    (state.step === "results" || state.step === "ready");
  const viewingLabel = formatAoiCaption(
    state.result?.label ?? state.label,
    state.result?.aoi ?? state.aoi,
  );
  const searchVisible = state.step === "area" && finderOpen;

  return (
    <div
      className={cn(
        "relative order-2 min-w-0 flex-1 max-sm:order-1",
        panelOpen
          ? "max-sm:h-[42dvh] max-sm:max-h-[360px] max-sm:min-h-[220px] max-sm:flex-none"
          : "max-sm:min-h-0 max-sm:flex-1",
      )}
    >
      <MapView
        state={state}
        drawing={drawing}
        onArea={setArea}
        onError={setError}
        waterCells={provider.maskCells}
        maxSideKm={maxSideKm}
      />
      <MapStatusBanner />
      {viewingActive ? (
        <div
          className={cn(
            "absolute left-1/2 z-[605] flex w-max max-w-[min(90%,22rem)] -translate-x-1/2 items-center gap-2 rounded-sm border border-line bg-paper px-3 py-1 text-[13px] text-fg shadow-[0_3px_12px_#15324815]",
            "max-sm:left-3.5 max-sm:w-[calc(100%-6.5rem)] max-sm:max-w-none max-sm:translate-x-0",
            searchVisible ? "top-[5.25rem]" : "top-4 max-sm:top-3.5",
          )}
        >
          <span className="min-w-0">
            <span className="text-fg-muted">Viendo · </span>
            <span className="font-medium text-ink">{viewingLabel}</span>
          </span>
          <button
            type="button"
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-none border-0 bg-transparent px-2 text-[13px] font-medium text-ink underline-offset-2 hover:underline"
            onClick={() => navigate(paths.results)}
          >
            Resultados
          </button>
        </div>
      ) : null}
      {state.result ? (
        <div className="absolute bottom-6 left-6 z-[600] max-w-[min(90%,16rem)] max-lg:left-4 max-sm:bottom-3.5 max-sm:left-3.5 max-sm:max-w-[calc(100%-4.5rem)]">
          <MapLegend
            mode={state.mode}
            mask={state.mask}
            slider={state.slider}
            hasFusion={Boolean(state.result.overlays?.fusion)}
            variant="map"
          />
        </div>
      ) : null}
      <div
        className="absolute bottom-6 left-1/2 z-[600] flex max-w-[min(90%,28rem)] -translate-x-1/2 items-center gap-2 truncate rounded-sm border border-line bg-[#ffffffef] px-3 py-2 text-[9px] text-fg-muted max-lg:hidden"
        title={mapCaption}
      >
        <span className="truncate text-fg">{headline}</span>
        <span className="shrink-0 text-fg-soft" aria-hidden>
          ·
        </span>
        <span className="shrink-0 tabular-nums">{km2}</span>
      </div>
      <div className="absolute top-6 right-6 z-[710] flex flex-col gap-3 max-sm:top-4 max-sm:right-3 max-sm:gap-2.5">
        <button
          type="button"
          aria-label={panelOpen ? "Ocultar panel" : "Mostrar panel"}
          aria-pressed={panelOpen}
          className="flex size-[44px] cursor-pointer items-center justify-center rounded-md border border-line bg-paper p-0 text-fg shadow-[0_3px_12px_#15324815]"
          onClick={() => setPanelOpen(!panelOpen)}
        >
          <Layers size={24} />
        </button>
        <button
          type="button"
          aria-label={
            fullscreen ? "Salir de pantalla completa" : "Pantalla completa"
          }
          className="flex size-[44px] cursor-pointer items-center justify-center rounded-md border border-line bg-paper p-0 text-fg shadow-[0_3px_12px_#15324815]"
          onClick={() => void toggleFullscreen()}
        >
          {fullscreen ? <Minimize size={24} /> : <Maximize size={24} />}
        </button>
      </div>
      <div
        className="absolute top-6 right-[5.5rem] z-[650] flex rounded-sm border border-line bg-paper p-0.5 shadow-[0_2px_8px_#15324812] max-sm:hidden"
        role="group"
        aria-label="Variante"
      >
        <button
          type="button"
          aria-pressed={state.variant === "floating"}
          aria-label="Panel flotante"
          className={cn(
            "inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-sm border-0 px-2 py-1.5 text-[10px]",
            state.variant === "floating"
              ? "bg-accent-soft text-ink"
              : "bg-transparent text-fg-muted",
          )}
          onClick={() => patch({ variant: "floating" })}
        >
          <RectangleHorizontal size={16} /> A
        </button>
        <button
          type="button"
          aria-pressed={state.variant === "sidebar"}
          aria-label="Panel lateral"
          className={cn(
            "inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-sm border-0 px-2 py-1.5 text-[10px]",
            state.variant === "sidebar"
              ? "bg-accent-soft text-ink"
              : "bg-transparent text-fg-muted",
          )}
          onClick={() => patch({ variant: "sidebar" })}
        >
          <PanelLeft size={16} /> B
        </button>
      </div>
    </div>
  );
}
