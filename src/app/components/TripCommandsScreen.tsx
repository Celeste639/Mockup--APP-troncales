import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  Package,
  Lock,
  Navigation,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

interface TripCommandsScreenProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

interface CommandStatus {
  loadComplete: boolean;
  sealed: boolean;
  routeStarted: boolean;
}

export function TripCommandsScreen({
  onBack,
  onNavigate,
}: TripCommandsScreenProps) {
  const [status, setStatus] = useState<CommandStatus>({
    loadComplete: false,
    sealed: false,
    routeStarted: false,
  });

  const handleLoadComplete = () => {
    setStatus((prev) => ({ ...prev, loadComplete: true }));
  };

  const handleSealed = () => {
    if (status.loadComplete) {
      setStatus((prev) => ({ ...prev, sealed: true }));
    }
  };

  const handleStartRoute = () => {
    if (status.loadComplete && status.sealed) {
      setStatus((prev) => ({ ...prev, routeStarted: true }));
    }
  };

  const canSeal = status.loadComplete;
  const canStartRoute = status.loadComplete && status.sealed;
  const allComplete = status.loadComplete && status.sealed && status.routeStarted;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-card border-b border-border p-4 flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-foreground">Comandos de Viaje</h1>
      </header>

      <div className="flex-1 p-6 space-y-4">
        <div className="space-y-3">
          <Button
            onClick={handleLoadComplete}
            disabled={status.loadComplete}
            className="w-full h-16 bg-card border-2 border-border hover:border-primary text-foreground hover:text-primary justify-start gap-4 disabled:border-primary/50 disabled:bg-primary/10"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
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

          <Button
            onClick={handleSealed}
            disabled={!canSeal || status.sealed}
            className="w-full h-16 bg-card border-2 border-border hover:border-primary text-foreground hover:text-primary justify-start gap-4 disabled:border-primary/50 disabled:bg-primary/10 disabled:opacity-50"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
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
            onClick={handleStartRoute}
            disabled={!canStartRoute || status.routeStarted}
            className="w-full h-16 bg-card border-2 border-border hover:border-primary text-foreground hover:text-primary justify-start gap-4 disabled:border-primary/50 disabled:bg-primary/10 disabled:opacity-50"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <Navigation className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-base">INICIO DE RUTA</p>
              <p className="text-xs text-muted-foreground">
                Comenzar el viaje
              </p>
            </div>
            {status.routeStarted && (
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
            Reportar Contingencia
          </Button>

          {allComplete && (
            <Button
              onClick={() => onNavigate("route-completion")}
              className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              IR A FINALIZACIÓN
            </Button>
          )}
        </div>

        <div className="pt-6 space-y-2">
          <div className="flex items-center justify-between p-3 bg-card rounded-lg">
            <span className="text-sm text-muted-foreground">
              Progreso del viaje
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
