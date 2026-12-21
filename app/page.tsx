import { SmoothScroll, Sunset, TopBar } from "@/components/v5/chrome"
import { Predecode, ViewProvider } from "@/components/v5/kit"
import { Hero } from "@/components/v5/hero"
import { Statement } from "@/components/v5/statement"
import { Work } from "@/components/v5/work"
import { Experience } from "@/components/v5/experience"
import { AlsoBuilt } from "@/components/v5/also-built"
import { Recognition } from "@/components/v5/recognition"
import { Stack } from "@/components/v5/stack"
import { ContextMenu, Cuts, Grain, Hud, Intro } from "@/components/v5/film"
import { Magnetic, SlapStickers } from "@/components/v5/extras"
import { InkLine } from "@/components/v5/ink"
import { Contact } from "@/components/v5/contact"

export default function Page() {
  return (
    <ViewProvider>
      <SmoothScroll />
      <Predecode />
      <Sunset />
      <TopBar />
      <Cuts />
      <Hud />
      <Grain />
      <SlapStickers />
      <Magnetic />
      <ContextMenu />
      <InkLine />
      <Intro />
      <main className="overflow-x-clip">
        <Hero />
        <Statement />
        <Work />
        <Experience />
        <AlsoBuilt />
        <Recognition />
        <Stack />
        <Contact />
      </main>
    </ViewProvider>
  )
}
