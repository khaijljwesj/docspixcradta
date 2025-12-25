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
import InstallationPage from "./pages/docs/InstallationPage";
import FirstGenerationPage from "./pages/docs/FirstGenerationPage";
import AccountSettingsPage from "./pages/docs/AccountSettingsPage";
import UIOverviewPage from "./pages/docs/UIOverviewPage";
import ImageToImagePage from "./pages/docs/ImageToImagePage";
import StyleTransferPage from "./pages/docs/StyleTransferPage";
import InpaintingPage from "./pages/docs/InpaintingPage";
import BackgroundRemovalPage from "./pages/docs/BackgroundRemovalPage";
import BatchGenerationPage from "./pages/docs/BatchGenerationPage";
import AspectRatiosPage from "./pages/docs/AspectRatiosPage";
import ModelsPage from "./pages/docs/ModelsPage";
import AdvancedParamsPage from "./pages/docs/AdvancedParamsPage";
import NegativePromptsPage from "./pages/docs/NegativePromptsPage";
import SeedControlPage from "./pages/docs/SeedControlPage";
import EffectivePromptsPage from "./pages/docs/EffectivePromptsPage";
import PromptExamplesPage from "./pages/docs/PromptExamplesPage";
import MagicPromptPage from "./pages/docs/MagicPromptPage";
import StyleKeywordsPage from "./pages/docs/StyleKeywordsPage";
import CanvasEditorPage from "./pages/docs/CanvasEditorPage";
import ImageUpscalingPage from "./pages/docs/ImageUpscalingPage";
import RemixVariationsPage from "./pages/docs/RemixVariationsPage";
import CommunitySharingPage from "./pages/docs/CommunitySharingPage";
import FreePlanPage from "./pages/docs/FreePlanPage";
import BasicPlanPage from "./pages/docs/BasicPlanPage";
import PremiumPlanPage from "./pages/docs/PremiumPlanPage";
import ProPlanPage from "./pages/docs/ProPlanPage";
import ContactPage from "./pages/docs/ContactPage";
import NotFound from "./pages/NotFound";

// Service pages
import MetadataGenerationPage from "./pages/services/MetadataGenerationPage";
import AIPromptGeneratorPage from "./pages/services/AIPromptGeneratorPage";
import Image2PromptPage from "./pages/services/Image2PromptPage";
import AIHumanizerPage from "./pages/services/AIHumanizerPage";
import ImageGeneratorPage from "./pages/services/ImageGeneratorPage";
import VideoGeneratorPage from "./pages/services/VideoGeneratorPage";
import AISpeechGeneratorPage from "./pages/services/AISpeechGeneratorPage";
import ImageUpscalerPage from "./pages/services/ImageUpscalerPage";
import BackgroundRemoverPage from "./pages/services/BackgroundRemoverPage";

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
          <Route path="/docs/installation" element={<InstallationPage />} />
          <Route path="/docs/first-generation" element={<FirstGenerationPage />} />
          <Route path="/docs/account-settings" element={<AccountSettingsPage />} />
          <Route path="/docs/ui-overview" element={<UIOverviewPage />} />
          <Route path="/docs/image-to-image" element={<ImageToImagePage />} />
          <Route path="/docs/style-transfer" element={<StyleTransferPage />} />
          <Route path="/docs/inpainting" element={<InpaintingPage />} />
          <Route path="/docs/background-removal" element={<BackgroundRemovalPage />} />
          <Route path="/docs/batch-generation" element={<BatchGenerationPage />} />
          <Route path="/docs/aspect-ratios" element={<AspectRatiosPage />} />
          <Route path="/docs/models" element={<ModelsPage />} />
          <Route path="/docs/advanced-params" element={<AdvancedParamsPage />} />
          <Route path="/docs/negative-prompts" element={<NegativePromptsPage />} />
          <Route path="/docs/seed-control" element={<SeedControlPage />} />
          <Route path="/docs/effective-prompts" element={<EffectivePromptsPage />} />
          <Route path="/docs/prompt-gallery" element={<PromptExamplesPage />} />
          <Route path="/docs/magic-prompt" element={<MagicPromptPage />} />
          <Route path="/docs/style-keywords" element={<StyleKeywordsPage />} />
          <Route path="/docs/canvas-editor" element={<CanvasEditorPage />} />
          <Route path="/docs/upscaling" element={<ImageUpscalingPage />} />
          <Route path="/docs/remix" element={<RemixVariationsPage />} />
          <Route path="/docs/community" element={<CommunitySharingPage />} />
          <Route path="/docs/free-plan" element={<FreePlanPage />} />
          <Route path="/docs/basic-plan" element={<BasicPlanPage />} />
          <Route path="/docs/premium-plan" element={<PremiumPlanPage />} />
          <Route path="/docs/pro-plan" element={<ProPlanPage />} />
          <Route path="/docs/contact" element={<ContactPage />} />
          
          {/* Service pages */}
          <Route path="/services/metadata-generation" element={<MetadataGenerationPage />} />
          <Route path="/services/ai-prompt-generator" element={<AIPromptGeneratorPage />} />
          <Route path="/services/image2prompt" element={<Image2PromptPage />} />
          <Route path="/services/ai-humanizer" element={<AIHumanizerPage />} />
          <Route path="/services/image-generator" element={<ImageGeneratorPage />} />
          <Route path="/services/video-generator" element={<VideoGeneratorPage />} />
          <Route path="/services/ai-speech-generator" element={<AISpeechGeneratorPage />} />
          <Route path="/services/image-upscaler" element={<ImageUpscalerPage />} />
          <Route path="/services/background-remover" element={<BackgroundRemoverPage />} />
          
          {/* Placeholder routes */}
          <Route path="/docs/*" element={<Index />} />
          <Route path="/api" element={<APIOverviewPage />} />
          <Route path="/pricing" element={<Index />} />
          <Route path="/blog" element={<Index />} />
          <Route path="/community" element={<Index />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
