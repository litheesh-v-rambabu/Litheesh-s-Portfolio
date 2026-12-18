import SEO from "../components/SEO";
import PageHeader from "../components/sections/PageHeader";
import ProjectExplorer from "../components/sections/ProjectExplorer";
import ContactCTA from "../components/sections/ContactCTA";

const ProjectsPage = () => (
  <>
      <SEO
        title="Projects — Litheesh Velakaturi | AI, ML & Web Portfolio"
        description="Explore Litheesh Velakaturi's projects: a multi-agent RAG platform, an LLM agent flight recorder, an enterprise GenAI RAG API, an ML model serving pipeline with drift monitoring, SmartSnow deep RL snow plow routing, and production web apps."
        keywords="AI ML projects portfolio, code suggester LLM, brain tumor segmentation CNN, NLTA browser extension multilingual, dog breed classifier ResNet, blockchain e-voting Ethereum, Anbu CocoMart ecommerce, KS Modular website, AuSmile dental, LangChain projects, TensorFlow projects"
        canonical="https://litheesh.com/projects"
        name="Litheesh Velakaturi Rambabu"
        type="article"
      />
    <PageHeader
      eyebrow="Projects"
      title="Things I've built"
      description="AI/ML systems and production web apps. Filter by type, search by tech, and open any card for details."
    />
    <section className="container-x">
      <ProjectExplorer />
    </section>
    <ContactCTA />
  </>
);

export default ProjectsPage;
