import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { ArrowLeft, Send, AlertTriangle } from "lucide-react";
import { Badge } from "./ui/badge";

interface ContingenciesScreenProps {
  onBack: () => void;
}

const contingencyTypes = [
  { id: "gendarmeria", label: "Control de Gendarmería", icon: "🚔" },
  { id: "rotura", label: "Rotura Mecánica", icon: "🔧" },
  { id: "combustible", label: "Falta de Combustible", icon: "⛽" },
  { id: "clima", label: "Condiciones Climáticas", icon: "🌧️" },
  { id: "accidente", label: "Accidente de Tránsito", icon: "⚠️" },
  { id: "documentacion", label: "Problemas con Documentación", icon: "📄" },
  { id: "otro", label: "Otra Demora", icon: "⏱️" },
];

export function ContingenciesScreen({ onBack }: ContingenciesScreenProps) {
  const [selectedType, setSelectedType] = useState("");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selectedType && comment) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setSelectedType("");
        setComment("");
        onBack();
      }, 2000);
    }
  };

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
        <h1 className="text-foreground">Contingencias</h1>
      </header>

      <div className="flex-1 p-6 space-y-6">
        <div className="flex items-start gap-3 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-foreground">
              Reporte las demoras o incidentes durante el viaje.
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              El área de Tráfico será notificada inmediatamente.
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-foreground">Tipo de Contingencia</Label>
          <div className="grid grid-cols-2 gap-3">
            {contingencyTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`h-20 rounded-lg border-2 transition-all flex flex-col items-center justify-center gap-1 ${
                  selectedType === type.id
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary/50"
                }`}
              >
                <span className="text-2xl">{type.icon}</span>
                <span className="text-xs text-center px-2">{type.label}</span>
              </button>
            ))}
          </div>
        </div>

        {selectedType && (
          <div className="space-y-2">
            <Label htmlFor="comment" className="text-foreground">
              Descripción / Comentario
            </Label>
            <Textarea
              id="comment"
              placeholder="Describa la situación con el mayor detalle posible..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={6}
              className="bg-card border-border text-foreground resize-none"
            />
            <p className="text-xs text-muted-foreground">
              Mínimo 10 caracteres
            </p>
          </div>
        )}

        {submitted ? (
          <div className="flex items-center justify-center p-6 bg-primary/10 border border-primary/20 rounded-lg">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mx-auto">
                <Send className="w-6 h-6 text-primary-foreground" />
              </div>
              <p className="text-foreground">Notificación enviada</p>
              <p className="text-sm text-muted-foreground">
                Tráfico ha sido informado
              </p>
            </div>
          </div>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={!selectedType || comment.length < 10}
            className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground gap-2 disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
            NOTIFICAR A TRÁFICO
          </Button>
        )}
      </div>
    </div>
  );
}
