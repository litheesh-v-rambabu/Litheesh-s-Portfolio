import SEO from "../components/SEO";
import Hero from "../components/Hero";
import HomeHeader from "../components/home/HomeHeader";
import CaseStudyCard from "../components/home/CaseStudyCard";
import ProofStrip from "../components/home/ProofStrip";
import HomeContact from "../components/home/HomeContact";
import Bit from "../components/home/Bit";
import { Link } from "react-router-dom";
import { IconArrowRight } from "../components/ui/Icons";
import { showcase, projects } from "../constants";

// Home page: intro → selected work as short case studies → where I've worked,
// studied and been recognised → contact. The other pages hold the full detail.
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

    <section id="work" className="container-x py-20 sm:py-28">
      <HomeHeader
        label="Selected work"
        title="Projects, told as problem, solution and impact"
        description="Four projects I'd show first. Each card links to the code."
      />
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {showcase.map((p, i) => (
          <CaseStudyCard key={p.name} project={p} index={i} />
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link to="/projects" className="btn-ghost h-12 px-6 text-[15px]">
          See all {projects.length} projects <IconArrowRight width={17} height={17} />
        </Link>
      </div>
    </section>

    <section id="proof" className="container-x py-20 sm:py-28">
      <HomeHeader
        label="Experience & recognition"
        title="Where I've worked and studied"
      />
      <ProofStrip />
      <div className="mt-8">
        <Link to="/experience" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-violet hover:text-white">
          Full experience <IconArrowRight width={16} height={16} />
        </Link>
      </div>
    </section>

    <section id="contact" className="container-x py-20 sm:py-28">
      <HomeContact />
    </section>

    <Bit />
  </>
);

export default HomePage;
