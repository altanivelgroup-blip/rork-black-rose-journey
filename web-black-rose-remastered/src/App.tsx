import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import { ExperienceProvider } from "@/experience/ExperienceContext";
import { Layout } from "@/components/Layout";

import Landing from "./pages/Landing";
import Journey from "./pages/Journey";
import Act from "./pages/Act";
import Poem from "./pages/Poem";
import Gallery from "./pages/Gallery";
import Collection from "./pages/Collection";
import ProductDetail from "./pages/ProductDetail";
import Store from "./pages/Store";
import About from "./pages/About";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ExperienceProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/journey" element={<Journey />} />
              <Route path="/journey/:actId" element={<Act />} />
              <Route path="/journey/:actId/:poemId" element={<Poem />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/collection" element={<Collection />} />
              <Route path="/collection/:productId" element={<ProductDetail />} />
              <Route path="/store" element={<Store />} />
              <Route path="/about" element={<About />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ExperienceProvider>
  </QueryClientProvider>
);

export default App;
