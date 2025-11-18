import About from '@/components/About';
import Awards from '@/components/Awards';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import Projects from '@/components/Projects';
import ScrollToTop from '@/components/ScrollToTop';
import Skills from '@/components/Skills';
import {
  awards,
  education,
  experiences,
  personalInfo,
  projects,
  skills,
} from '@/data/portfolio';

export default function Page() {
  return (
    <div className="min-h-screen bg-surface text-white">
      <Navbar personalInfo={personalInfo} />
      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-24 pt-32 md:gap-28">
        <Hero
          personalInfo={personalInfo}
          projectCount={projects.length}
          experienceCount={experiences.length}
          awardCount={awards.length}
        />
        <About personalInfo={personalInfo} education={education} />
        <Skills skillGroups={skills} />
        <Experience experiences={experiences} />
        <Projects projects={projects} />
        <Awards awards={awards} />
        <Contact personalInfo={personalInfo} />
      </main>
      <Footer personalInfo={personalInfo} />
      <ScrollToTop />
    </div>
  );
}
