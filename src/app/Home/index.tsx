import AboutSection from "./components/AboutSection"
import CertificationsSection from "./components/CertificationsSection"
import ExperienceSection from "./components/ExperienceSection"
import HeroSection from "./components/HeroSection"
import ProjectsSection from "./components/ProjectsSection"

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 md:max-w-5xl">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <CertificationsSection />
      <ProjectsSection />
    </main>
  )
}
