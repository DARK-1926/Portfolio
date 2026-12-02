import { Cursor, Intro, ProgressBar, SmoothScroll, TopBar, Wipe } from "@/components/v5/chrome"
import { ViewProvider } from "@/components/v5/kit"
import { Hero } from "@/components/v5/hero"
import { Statement } from "@/components/v5/statement"
import { Work } from "@/components/v5/work"
import { Experience } from "@/components/v5/experience"
import { AlsoBuilt } from "@/components/v5/also-built"
import { Recognition } from "@/components/v5/recognition"
import { Stack } from "@/components/v5/stack"
import { Contact } from "@/components/v5/contact"

export default function Page() {
  return (
    <ViewProvider>
      <SmoothScroll />
      <Intro />
      <ProgressBar />
      <Cursor />
      <TopBar />
      <main className="overflow-x-clip">
        <Hero />
        <Wipe from="dark" to="paper" />
        <Statement />
        <Wipe from="paper" to="dark" />
        <Work />
        <Wipe from="dark" to="paper" />
        <Experience />
        <AlsoBuilt />
        <Recognition />
        <Stack />
        <Wipe from="paper" to="dark" />
        <Contact />
      </main>
    </ViewProvider>
  )
}
