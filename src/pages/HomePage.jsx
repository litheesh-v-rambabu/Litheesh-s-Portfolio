import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import Hero from "../components/Hero";
import SectionHeader from "../components/ui/SectionHeader";
import { IconArrowRight } from "../components/ui/Icons";
import AboutSnapshot from "../components/sections/AboutSnapshot";
import ExperienceTimeline from "../components/sections/ExperienceTimeline";
import ProjectExplorer from "../components/sections/ProjectExplorer";
import SkillsGrid from "../components/sections/SkillsGrid";
import CredentialCard from "../components/sections/CredentialCard";
import ContactCTA from "../components/sections/ContactCTA";
import { projects, certifications, achievements } from "../constants";

// Projects shown on the home page, in this order. Edit the names to change them.
const FEATURED = ["Multi-Agent RAG Platform for Support Operations", "Agent Flight Recorder", "SmartSnow"];

const featured = FEATURED.map((n) => projects.find((p) => p.name === n)).filter(Boolean);

// One scrolling page that previews everything, with a link to each full page.
const HomePage = () => (
  <>
      <SEO
        title="Litheesh Velakaturi Rambabu — AI & ML Engineer | Portfolio"
        description="AI & ML Engineer specialising in LLM agents, RAG, time-series forecasting, computer vision, FastAPI, and AWS. Masters student in Artificial Intelligence at University at Buffalo (SUNY). Open to full-time, freelance, and research roles."
        keywords="Litheesh Velakaturi, AI ML Engineer, machine learning engineer, LLM developer, LangChain, computer vision, RAG pipeline, FastAPI, LangGraph, XGBoost, time-series forecasting, Python developer, New York, AI portfolio"
        canonical="https://litheesh.com"
        name="Litheesh Velakaturi Rambabu"
        type="website"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Litheesh Velakaturi Rambabu",
          "url": "https://litheesh.com",
          "image": "https://litheesh.com/og-image.png",
          "jobTitle": "AI & ML Engineer",
          "description": "AI & ML Engineer specialising in LLM agents, RAG, forecasting, computer vision, and production ML APIs. Masters student in AI at University at Buffalo.",
          "email": "vrlitheesh2002@gmail.com",
          "telephone": "+17163689971",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "New York",
            "addressRegion": "NY",
            "addressCountry": "US"
          },
          "alumniOf": [
            {
              "@type": "EducationalOrganization",
              "name": "University at Buffalo (SUNY)",
              "url": "https://www.buffalo.edu"
            },
            {
              "@type": "EducationalOrganization",
              "name": "Visvesvaraya Technological University (KSIT)",
              "url": "https://vtu.ac.in"
            }
          ],
          "knowsAbout": ["Artificial Intelligence", "Machine Learning", "LLMs", "Computer Vision", "Python", "TensorFlow", "PyTorch", "LangChain", "React", "AWS"],
          "sameAs": [
            "https://linkedin.com/in/litheesh-rambabu",
            "https://github.com/litheesh-v-rambabu"
          ]
        }}
      />

    <Hero />

    <section id="about" className="container-x pt-28 sm:pt-36">
      <SectionHeader index="01" eyebrow="About" title="Engineer first, researcher at heart." action={{ to: "/about", label: "More about me" }} />
      <AboutSnapshot />
    </section>

    <section id="work" className="container-x pt-28 sm:pt-36">
      <SectionHeader
        index="02"
        eyebrow="Selected work"
        title="Things I've built"
        description="A few favourites. Open any card for the full story, numbers and stack."
        action={{ to: "/projects", label: `All ${projects.length} projects` }}
      />
      <ProjectExplorer items={featured} showControls={false} />
    </section>

    <section id="experience" className="container-x pt-28 sm:pt-36">
      <SectionHeader index="03" eyebrow="Experience" title="Where I've worked" action={{ to: "/experience", label: "Full timeline" }} />
      <ExperienceTimeline compact limit={3} />
    </section>

    <section id="skills" className="container-x pt-28 sm:pt-36">
      <SectionHeader index="04" eyebrow="Toolbox" title="Skills & stack" />
      <SkillsGrid />
    </section>

    <section id="credentials" className="container-x pt-28 sm:pt-36">
      <SectionHeader index="05" eyebrow="Credentials" title="Certifications & research" action={{ to: "/certifications", label: "All certifications" }} />
      <div className="grid gap-5 md:grid-cols-3">
        {[...achievements.slice(0, 1), ...certifications.slice(0, 2)].map((c, i) => (
          <CredentialCard key={c.title} item={c} index={i} />
        ))}
      </div>
      <Link
        to="/achievements"
        className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-teal transition-colors hover:text-white"
      >
        All achievements and publications
        <IconArrowRight className="transition-transform group-hover:translate-x-1" />
      </Link>
    </section>

    <ContactCTA />
  </>
);

export default HomePage;
