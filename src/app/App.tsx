import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { DashboardScreen } from "./components/DashboardScreen";
import { HDRSelectorScreen } from "./components/HDRSelectorScreen";
import { UnitSelectorScreen } from "./components/UnitSelectorScreen";
import { TripCommandsScreen } from "./components/TripCommandsScreen";
import { ContingenciesScreen } from "./components/ContingenciesScreen";
import { RouteCompletionScreen } from "./components/RouteCompletionScreen";
import { StopDetailScreen } from "./components/StopDetailScreen";

type Screen =
  | "login"
  | "dashboard"
  | "hdr-selector"
  | "unit-selector"
  | "trip-commands"
  | "contingencies"
  | "route-completion"
  | "stop-detail";

const mockStops = [
  { id: 1, name: "Depósito Central Rosario", address: "Av. Belgrano 1234" },
  { id: 2, name: "Planta Industrial Norte", address: "Ruta 9 Km 45" },
  { id: 3, name: "Centro de Distribución Sur", address: "Calle 7 s/n" },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("login");
  const [driverId, setDriverId] = useState("");
  const [company, setCompany] = useState("");
  const [currentStopIndex, setCurrentStopIndex] = useState(0);

  const handleLogin = (id: string, comp: string) => {
    setDriverId(id);
    setCompany(comp);
    setCurrentScreen("dashboard");
  };

  const handleLogout = () => {
    setDriverId("");
    setCompany("");
    setCurrentScreen("login");
    setCurrentStopIndex(0);
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen as Screen);
  };

  const handleNextStop = () => {
    if (currentStopIndex < mockStops.length - 1) {
      setCurrentStopIndex(currentStopIndex + 1);
    }
  };

  const handleCompleteRoute = () => {
    setCurrentStopIndex(0);
    setCurrentScreen("route-completion");
  };

  const handleFinish = () => {
    setCurrentScreen("dashboard");
    setCurrentStopIndex(0);
  };

  const currentStop = mockStops[currentStopIndex];

  return (
    <div className="size-full bg-background overflow-auto">
      {currentScreen === "login" && <LoginScreen onLogin={handleLogin} />}
      {currentScreen === "dashboard" && (
        <DashboardScreen
          driverId={driverId}
          company={company}
          onLogout={handleLogout}
          onNavigate={handleNavigate}
        />
      )}
      {currentScreen === "hdr-selector" && (
        <HDRSelectorScreen
          onBack={() => setCurrentScreen("dashboard")}
          onNavigate={handleNavigate}
        />
      )}
      {currentScreen === "stop-detail" && (
        <StopDetailScreen
          stopNumber={currentStopIndex + 1}
          totalStops={mockStops.length}
          stopName={currentStop.name}
          stopAddress={currentStop.address}
          onBack={() => setCurrentScreen("hdr-selector")}
          onNavigate={handleNavigate}
          onNextStop={handleNextStop}
          onComplete={handleCompleteRoute}
        />
      )}
      {currentScreen === "unit-selector" && (
        <UnitSelectorScreen
          onBack={() => setCurrentScreen("hdr-selector")}
          onNavigate={handleNavigate}
        />
      )}
      {currentScreen === "trip-commands" && (
        <TripCommandsScreen
          onBack={() => setCurrentScreen("unit-selector")}
          onNavigate={handleNavigate}
        />
      )}
      {currentScreen === "contingencies" && (
        <ContingenciesScreen
          onBack={() => setCurrentScreen("stop-detail")}
        />
      )}
      {currentScreen === "route-completion" && (
        <RouteCompletionScreen
          onBack={() => setCurrentScreen("stop-detail")}
          onFinish={handleFinish}
        />
      )}
    </div>
  );
}