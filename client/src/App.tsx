import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Encyclopedia from "./pages/Encyclopedia";
import GoogleIntegration from "./pages/GoogleIntegration";
import RouteIQ from "./pages/RouteIQ";
import VideoLibrary from "./pages/VideoLibrary";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/encyclopedia"} component={Encyclopedia} />
      <Route path={"/google-integration"} component={GoogleIntegration} />
       <Route path="/routeiq" component={RouteIQ} />
      <Route path="/video-library" component={VideoLibrary} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
