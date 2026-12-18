import SEO from "../components/SEO";
import PageHeader from "../components/sections/PageHeader";
import SectionHeader from "../components/ui/SectionHeader";
import AboutSnapshot from "../components/sections/AboutSnapshot";
import SkillsGrid from "../components/sections/SkillsGrid";
import ContactCTA from "../components/sections/ContactCTA";
import { profile } from "../constants";

const AboutPage = () => (
  <>
      <SEO
        title="About Litheesh Velakaturi — AI & ML Engineer"
        description="Litheesh Velakaturi Rambabu is an AI & ML Engineer and Masters student in Artificial Intelligence at the University at Buffalo (SUNY). Experienced in time-series forecasting, LLM agents, RAG, computer vision, semantic search, and production ML APIs using Python, PyTorch, XGBoost, LangGraph, FastAPI, AWS, and Docker."
        keywords="Litheesh Velakaturi about, AI ML engineer bio, University at Buffalo AI, Masters artificial intelligence, LLM engineer, computer vision engineer, LangChain developer, YOLOv8, FastAPI developer, Python engineer New York"
        canonical="https://litheesh.com/about"
        name="Litheesh Velakaturi Rambabu"
        type="profile"
      />
    <PageHeader eyebrow="About" title={`Hi, I'm ${profile.firstName}.`} description={profile.tagline} />
    <section className="container-x">
      <AboutSnapshot full />
    </section>
    <section className="container-x pt-28">
      <SectionHeader eyebrow="Toolbox" title="Skills & stack" />
      <SkillsGrid />
    </section>
    <ContactCTA />
  </>
);

export default AboutPage;
