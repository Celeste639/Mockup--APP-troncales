import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  MapPin,
  Clock,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

interface RouteCompletionScreenProps {
  onBack: () => void;
  onFinish: () => void;
}

const mockStops = [
  {
    id: 1,
    name: "Depósito Central Rosario",
    plannedTime: "10:30",
    actualTime: "10:25",
    status: "completed",
    variance: -5,
  },
  {
    id: 2,
    name: "Planta Industrial Norte",
    plannedTime: "14:00",
    actualTime: "14:15",
    status: "completed",
    variance: 15,
  },
  {
    id: 3,
    name: "Centro de Distribución Sur",
    plannedTime: "17:30",
    actualTime: "17:30",
    status: "completed",
    variance: 0,
  },
];

export function RouteCompletionScreen({
  onBack,
  onFinish,
}: RouteCompletionScreenProps) {
  const totalVariance = mockStops.reduce((acc, stop) => acc + stop.variance, 0);
  const isOnTime = totalVariance <= 15;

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
        <h1 className="text-foreground">Finalización de Ruta</h1>
      </header>

      <div className="flex-1 p-6 space-y-6">
        <div
          className={`p-6 rounded-lg border-2 ${
            isOnTime
              ? "bg-green-500/10 border-green-500/50"
              : "bg-yellow-500/10 border-yellow-500/50"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Estado General</p>
              <h2
                className={`text-2xl ${
                  isOnTime ? "text-green-400" : "text-yellow-400"
                }`}
              >
                {isOnTime ? "En Tiempo" : "Con Demora"}
              </h2>
            </div>
            {isOnTime ? (
              <TrendingUp className="w-12 h-12 text-green-400" />
            ) : (
              <TrendingDown className="w-12 h-12 text-yellow-400" />
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Variación total:</span>
            <Badge
              variant={totalVariance <= 0 ? "default" : "outline"}
              className={
                totalVariance <= 0
                  ? "bg-green-500/20 text-green-400 border-green-500/50"
                  : "text-yellow-400 border-yellow-500/50"
              }
            >
              {totalVariance > 0 ? "+" : ""}
              {totalVariance} min
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-foreground">Resumen de Paradas</h3>
          <div className="space-y-3">
            {mockStops.map((stop, index) => (
              <div
                key={stop.id}
                className="bg-card border border-border rounded-lg p-4 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-primary">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-foreground">{stop.name}</p>
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>Parada {index + 1} de {mockStops.length}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pl-11">
                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Planificado</p>
                      <div className="flex items-center gap-1 text-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{stop.plannedTime}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Real</p>
                      <div className="flex items-center gap-1 text-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{stop.actualTime}</span>
                      </div>
                    </div>
                  </div>
                  <Badge
                    variant={stop.variance <= 0 ? "default" : "outline"}
                    className={
                      stop.variance <= 0
                        ? "bg-primary/20 text-primary border-primary/50"
                        : "text-yellow-400 border-yellow-500/50"
                    }
                  >
                    {stop.variance > 0 ? "+" : ""}
                    {stop.variance} min
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 space-y-3">
          <Button
            onClick={onFinish}
            className="w-full h-16 bg-primary hover:bg-primary/90 text-primary-foreground text-lg"
          >
            FIN DE RUTA
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            Al confirmar, se enviará el reporte completo a Tráfico
          </p>
        </div>
      </div>
    </div>
  );
}
