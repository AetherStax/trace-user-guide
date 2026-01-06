import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Filter, Navigation, CheckCircle2, MousePointerClick } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data for map points
const INITIAL_POINTS = [
  { id: 1, x: 20, y: 30, status: "prospect", cluster: "A" },
  { id: 2, x: 25, y: 35, status: "prospect", cluster: "A" },
  { id: 3, x: 22, y: 25, status: "prospect", cluster: "A" },
  { id: 4, x: 60, y: 60, status: "customer", cluster: "B" },
  { id: 5, x: 65, y: 55, status: "customer", cluster: "B" },
  { id: 6, x: 80, y: 20, status: "lead", cluster: "C" },
];

const STEPS = [
  {
    id: "start",
    title: "Start Territory Blitz",
    description: "Your goal is to visit 5 prospects in the 'North Hills' area today. Let's find them.",
    action: "Open Filters",
    icon: <Filter className="w-4 h-4 mr-2" />,
  },
  {
    id: "filter",
    title: "Filter by Criteria",
    description: "Filter map to show only 'Prospects' with 'Last Visit > 30 Days'.",
    action: "Apply Filter",
    icon: <MousePointerClick className="w-4 h-4 mr-2" />,
  },
  {
    id: "select",
    title: "Identify Cluster",
    description: "Notice the cluster of pins in the top-left. Use the Lasso tool to select them.",
    action: "Lasso Cluster",
    icon: <MapPin className="w-4 h-4 mr-2" />,
  },
  {
    id: "optimize",
    title: "Optimize Route",
    description: "RouteIQ calculates the most efficient path to visit all 3 selected prospects.",
    action: "Create Route",
    icon: <Navigation className="w-4 h-4 mr-2" />,
  },
  {
    id: "finish",
    title: "Ready to Drive!",
    description: "Route created! Total time: 1h 45m. Syncing to mobile app...",
    action: "Restart Demo",
    icon: <CheckCircle2 className="w-4 h-4 mr-2" />,
  },
];

export function TerritoryBlitzSimulator() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const step = STEPS[currentStepIndex];

  const handleNext = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    } else {
      setCurrentStepIndex(0);
    }
  };

  // Visual logic for points based on step
  const getPointStyle = (point: any) => {
    let color = "bg-slate-400"; // Default gray
    let scale = "scale-100";
    let opacity = "opacity-100";

    if (currentStepIndex >= 1) {
      // Filter applied: only show prospects (cluster A)
      if (point.cluster !== "A") opacity = "opacity-20";
      else color = "bg-blue-500";
    }

    if (currentStepIndex >= 2) {
      // Selected: highlight cluster A
      if (point.cluster === "A") {
        color = "bg-green-500";
        scale = "scale-125";
      }
    }

    return cn(
      "absolute w-4 h-4 rounded-full transition-all duration-500 shadow-sm border border-white",
      color,
      scale,
      opacity
    );
  };

  return (
    <Card className="w-full max-w-3xl mx-auto border-2 border-muted/50 overflow-hidden">
      <CardHeader className="bg-muted/30 pb-4">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <Navigation className="w-5 h-5 text-primary" />
              Territory Blitz Simulator
            </CardTitle>
            <CardDescription>Interactive training: Learn to plan a route in 30 seconds.</CardDescription>
          </div>
          <Badge variant="outline" className="text-xs font-mono">
            Step {currentStepIndex + 1} of {STEPS.length}
          </Badge>
        </div>
      </CardHeader>

      <div className="grid md:grid-cols-2 gap-0">
        {/* Left: Instructions */}
        <div className="p-6 flex flex-col justify-center border-r border-border/50 bg-card z-10">
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-primary">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
            
            <div className="pt-4">
              <Button onClick={handleNext} className="w-full sm:w-auto transition-all active:scale-95">
                {step.icon}
                {step.action}
              </Button>
            </div>
          </div>
        </div>

        {/* Right: Map Visualization */}
        <div className="relative h-64 bg-slate-100 dark:bg-slate-900 overflow-hidden">
          {/* Map Grid Background */}
          <div className="absolute inset-0 opacity-10" 
               style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
          </div>

          {/* Route Path (Visible only in optimize/finish steps) */}
          {(currentStepIndex >= 3) && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              <path 
                d="M 20 30 L 22 25 L 25 35" 
                fill="none" 
                stroke="#22c55e" 
                strokeWidth="2" 
                strokeDasharray="4 2"
                className="animate-pulse"
              />
            </svg>
          )}

          {/* Map Points */}
          {INITIAL_POINTS.map((point) => (
            <div
              key={point.id}
              className={getPointStyle(point)}
              style={{ left: `${point.x}%`, top: `${point.y}%` }}
            >
              {/* Tooltip-ish label for active points */}
              {currentStepIndex >= 1 && point.cluster === "A" && (
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-600 whitespace-nowrap">
                  {currentStepIndex >= 3 ? (point.id === 1 ? "1" : point.id === 3 ? "2" : "3") : ""}
                </div>
              )}
            </div>
          ))}

          {/* Lasso Selection Visual (Visible in Select step) */}
          {currentStepIndex === 2 && (
            <div className="absolute top-[20%] left-[15%] w-[15%] h-[20%] border-2 border-dashed border-primary rounded-xl bg-primary/10 animate-pulse" />
          )}
        </div>
      </div>
    </Card>
  );
}
