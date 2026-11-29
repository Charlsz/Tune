import { useMapApp } from "../../app/MapAppProvider";
import { useAppPage } from "../../app/useAppPage";
import { cn } from "../ui/cn";

/** Chip de estado sobre el mapa mientras consulta, preview o analiza. */
export default function MapStatusBanner() {
  const { loading, state, analyzeProgress, panelOpen, finderOpen } = useMapApp();
  const page = useAppPage();

  if (page !== "map") return null;

  const analyzing = state.step === "running";
  const previewLoading = state.selected.some(
    (s) => s?.previewStatus === "loading",
  );
  if (!loading && !analyzing && !previewLoading) return null;

  const scene =
    analyzeProgress?.scene === "after" ? "Después (2/2)" : "Antes (1/2)";
  const phase =
    analyzeProgress?.phase === "fetch"
      ? "descargando bandas"
      : analyzeProgress?.phase === "infer"
        ? "ejecutando modelo"
        : "preparando";

  const previewLabel =
    state.mode === "after" ? "Después" : state.mode === "before" ? "Antes" : null;
  const panelAnnounces = panelOpen && (loading || analyzing);
  const searchVisible = state.step === "area" && finderOpen;

  return (
    <div
      className={cn(
        "absolute left-1/2 z-[720] flex w-max max-w-[min(90%,22rem)] -translate-x-1/2 items-start gap-2.5 rounded-sm border border-line bg-paper px-3.5 py-2.5 text-[13px] leading-snug text-fg shadow-[0_3px_12px_#15324815]",
        "max-sm:left-3.5 max-sm:w-[calc(100%-6.5rem)] max-sm:max-w-none max-sm:translate-x-0",
        searchVisible ? "top-[5.25rem]" : "top-4 max-sm:top-3.5",
      )}
      role={panelAnnounces ? undefined : "status"}
      aria-live={panelAnnounces ? undefined : "polite"}
      aria-hidden={panelAnnounces || undefined}
    >
      <span className="tune-spinner tune-spinner-sm mt-0.5 shrink-0" aria-hidden />
      {loading ? (
        <span className="min-w-0">
          <strong className="font-medium text-ink">Consultando catálogo</strong>
          <span className="text-fg-muted"> · Sentinel-2 / STAC</span>
        </span>
      ) : analyzing ? (
        <span className="min-w-0">
          <strong className="font-medium text-ink">Analizando</strong>
          <span className="text-fg-muted">
            {" "}
            · {scene} · {phase}
          </span>
        </span>
      ) : (
        <span className="min-w-0">
          <strong className="font-medium text-ink">Cargando preview</strong>
          <span className="text-fg-muted">
            {previewLabel ? ` · ${previewLabel}` : ""} · AOI
          </span>
        </span>
      )}
    </div>
  );
}
