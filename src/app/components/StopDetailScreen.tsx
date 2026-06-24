import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Package,
  Lock,
  CheckCircle2,
  AlertCircle,
  Clock,
} from "lucide-react";

interface StopDetailScreenProps {
  stopNumber: number;
  totalStops: number;
  stopName: string;
  stopAddress: string;
  onBack: () => void;
  onNavigate: (screen: string) => void;
  onNextStop: () => void;
  onComplete: () => void;
}

interface StopStatus {
  loadStart: boolean;
  sealed: boolean;
  loadComplete: boolean;
}

export function StopDetailScreen({
  stopNumber,
  totalStops,
  stopName,
  stopAddress,
  onBack,
  onNavigate,
  onNextStop,
  onComplete,
}: StopDetailScreenProps) {
  const [status, setStatus] = useState<StopStatus>({
    loadStart: false,
    sealed: false,
    loadComplete: false,
  });

  const handleLoadStart = () => {
    setStatus((prev) => ({ ...prev, loadStart: true }));
  };

  const handleSealed = () => {
    if (status.loadStart) {
      setStatus((prev) => ({ ...prev, sealed: true }));
    }
  };

  const handleLoadComplete = () => {
    if (status.loadStart && status.sealed) {
      setStatus((prev) => ({ ...prev, loadComplete: true }));
    }
  };

  const canSeal = status.loadStart;
  const canComplete = status.loadStart && status.sealed;
  const allComplete = status.loadStart && status.sealed && status.loadComplete;
  const isLastStop = stopNumber === totalStops;

  const handleContinue = () => {
    if (allComplete) {
      if (isLastStop) {
        onComplete();
      } else {
        onNextStop();
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border p-4">
        <div className="flex items-center gap-3 mb-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-foreground">Parada {stopNumber} de {totalStops}</h1>
        </div>
        <div className="bg-muted/30 rounded-lg p-4 space-y-2">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <span className="text-primary">{stopNumber}</span>
            </div>
            <div className="flex-1">
              <p className="text-foreground">{stopName}</p>
              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                <MapPin className="w-3 h-3" />
                <span>{stopAddress}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 p-6 space-y-4">
        <div className="space-y-3">
          <Button
            onClick={handleLoadStart}
            disabled={status.loadStart}
            className="w-full h-20 bg-card border-2 border-border hover:border-primary text-foreground hover:text-primary justify-start gap-4 disabled:border-primary/50 disabled:bg-primary/10"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-base">INICIO DE CARGA</p>
              <p className="text-xs text-muted-foreground">
                Registrar hora de inicio
              </p>
            </div>
            {status.loadStart && (
              <CheckCircle2 className="w-6 h-6 text-primary" />
            )}
          </Button>

          <Button
            onClick={handleSealed}
            disabled={!canSeal || status.sealed}
            className="w-full h-20 bg-card border-2 border-border hover:border-primary text-foreground hover:text-primary justify-start gap-4 disabled:border-primary/50 disabled:bg-primary/10 disabled:opacity-50"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <Lock className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-base">PRECINTADO</p>
              <p className="text-xs text-muted-foreground">
                Registrar número de precinto
              </p>
            </div>
            {status.sealed && <CheckCircle2 className="w-6 h-6 text-primary" />}
          </Button>

          <Button
            onClick={handleLoadComplete}
            disabled={!canComplete || status.loadComplete}
            className="w-full h-20 bg-card border-2 border-border hover:border-primary text-foreground hover:text-primary justify-start gap-4 disabled:border-primary/50 disabled:bg-primary/10 disabled:opacity-50"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
              <Package className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-base">FIN DE CARGA</p>
              <p className="text-xs text-muted-foreground">
                Confirmar carga completa
              </p>
            </div>
            {status.loadComplete && (
              <CheckCircle2 className="w-6 h-6 text-primary" />
            )}
          </Button>
        </div>

        <div className="pt-4 space-y-3">
          <Button
            onClick={() => onNavigate("contingencies")}
            variant="outline"
            className="w-full h-12 border-border text-foreground gap-2"
          >
            <AlertCircle className="w-5 h-5" />
            Cargar Incidencia
          </Button>

          {allComplete && (
            <Button
              onClick={handleContinue}
              className="w-full h-16 bg-primary hover:bg-primary/90 text-primary-foreground gap-2 text-lg"
            >
              {isLastStop ? (
                <>
                  <CheckCircle2 className="w-6 h-6" />
                  COMPLETAR RUTA
                </>
              ) : (
                <>
                  SIGUIENTE PARADA
                  <ArrowRight className="w-6 h-6" />
                </>
              )}
            </Button>
          )}
        </div>

        <div className="pt-6">
          <div className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
            <span className="text-sm text-muted-foreground">
              Progreso de esta parada
            </span>
            <Badge
              variant="outline"
              className="border-primary text-primary"
            >
              {Object.values(status).filter(Boolean).length} / 3
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}
