import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import QuickStartPage from "./pages/docs/QuickStartPage";
import FAQPage from "./pages/docs/FAQPage";
import APIOverviewPage from "./pages/docs/APIOverviewPage";
import TextToImagePage from "./pages/docs/TextToImagePage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/docs" element={<Index />} />
          <Route path="/docs/quick-start" element={<QuickStartPage />} />
          <Route path="/docs/faq" element={<FAQPage />} />
          <Route path="/docs/api-overview" element={<APIOverviewPage />} />
          <Route path="/docs/text-to-image" element={<TextToImagePage />} />
          {/* Placeholder routes - redirect to main docs for now */}
          <Route path="/docs/*" element={<Index />} />
          <Route path="/api" element={<APIOverviewPage />} />
          <Route path="/pricing" element={<Index />} />
          <Route path="/blog" element={<Index />} />
          <Route path="/community" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
