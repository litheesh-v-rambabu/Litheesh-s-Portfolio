import SEO from "../components/SEO";
import PageHeader from "../components/sections/PageHeader";
import SectionHeader from "../components/ui/SectionHeader";
import ExperienceTimeline from "../components/sections/ExperienceTimeline";
import SkillsGrid from "../components/sections/SkillsGrid";
import ContactCTA from "../components/sections/ContactCTA";

const ExperiencePage = () => (
  <>
      <SEO
        title="Work Experience — Litheesh Velakaturi | AI & ML Engineer"
        description="Litheesh Velakaturi's professional experience: Junior AI/ML Engineer at Isahghan Minds building LLM chatbots and computer vision pipelines; Software Engineer Intern at ESI Software on AWS REST APIs; ML Intern at Coincent.ai for dog breed classification; and Freelance Web Developer since 2023."
        keywords="Litheesh experience, AI ML work history, Origin Studios AI engineering intern, Isahghan Minds engineer, ESI Software intern, Coincent AI intern, LLM chatbot developer, YOLOv8 engineer, AWS REST API, freelance web developer, machine learning career"
        canonical="https://litheesh.dev/experience"
        name="Litheesh Velakaturi Rambabu"
        type="article"
      />
    <PageHeader
      eyebrow="Experience"
      title="Where I've worked"
      description="From ML internships to shipping LLM features in production, newest first."
    />
    <section className="container-x">
      <ExperienceTimeline />
    </section>
    <section className="container-x pt-28">
      <SectionHeader eyebrow="Toolbox" title="Skills & stack" />
      <SkillsGrid />
    </section>
    <ContactCTA />
  </>
);

export default ExperiencePage;
