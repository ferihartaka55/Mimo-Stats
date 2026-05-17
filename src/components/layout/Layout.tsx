import { Outlet } from "react-router-dom"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { ScrollArea } from "@/components/ui/scroll-area"

export function Layout() {
  return (
    <div className="flex h-svh flex-col bg-background">
      <Header />
      <ScrollArea className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <Outlet />
        </div>
      </ScrollArea>
      <Footer />
    </div>
  )
}
