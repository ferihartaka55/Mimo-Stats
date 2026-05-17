import { BrowserRouter, Routes, Route } from "react-router-dom"
import { DataProvider } from "@/context"
import { Layout } from "@/components/layout"
import HomePage from "@/pages/HomePage"
import ModelsPage from "@/pages/ModelsPage"
import BenchmarksPage from "@/pages/BenchmarksPage"
import PricingPage from "@/pages/PricingPage"
import CommunityPage from "@/pages/CommunityPage"
import AboutPage from "@/pages/AboutPage"
import NewsPage from "@/pages/NewsPage"

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="models" element={<ModelsPage />} />
            <Route path="benchmarks" element={<BenchmarksPage />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="community" element={<CommunityPage />} />
            <Route path="news" element={<NewsPage />} />
            <Route path="about" element={<AboutPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  )
}
