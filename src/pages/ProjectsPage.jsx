import SEO from "../components/SEO";
import PageHeader from "../components/sections/PageHeader";
import ProjectExplorer from "../components/sections/ProjectExplorer";
import ContactCTA from "../components/sections/ContactCTA";

const ProjectsPage = () => (
  <>
      <SEO
        title="Projects — Litheesh Velakaturi | AI, ML & Web Portfolio"
        description="Explore Litheesh Velakaturi's projects: AI Code Suggester (CodeLlama-7B on AWS SageMaker), Brain Tumor Segmentation CNN, NLTA multilingual browser extension (5K+ users), Dog Breed Classifier (ResNet/EfficientNet), Blockchain e-Voting (IARJSET 2024), and production web apps for e-commerce and healthcare."
        keywords="AI ML projects portfolio, code suggester LLM, brain tumor segmentation CNN, NLTA browser extension multilingual, dog breed classifier ResNet, blockchain e-voting Ethereum, Anbu CocoMart ecommerce, KS Modular website, AuSmile dental, LangChain projects, TensorFlow projects"
        canonical="https://litheesh.dev/projects"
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
