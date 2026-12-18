import SEO from "../components/SEO";
import PageHeader from "../components/sections/PageHeader";
import SectionHeader from "../components/ui/SectionHeader";
import CredentialCard from "../components/sections/CredentialCard";
import ContactCTA from "../components/sections/ContactCTA";
import { certifications, achievements } from "../constants";

// Certifications and achievements share one page now. The old
// /certifications and /achievements URLs redirect here.
const CredentialsPage = () => (
  <>
    <SEO
      title="Credentials — Certifications & Publications | Litheesh Velakaturi"
      description="Certifications, research publications and achievements of Litheesh Velakaturi Rambabu, AI & ML Engineer: Oracle OCI Generative AI Professional, IARJSET 2024 publication on blockchain e-voting, Databricks Lakehouse and more."
      keywords="Litheesh certifications, OCI Generative AI certified, IARJSET publication, blockchain e-voting research, Databricks Lakehouse, AI ML credentials"
      canonical="https://litheesh.dev/credentials"
      name="Litheesh Velakaturi Rambabu"
      type="article"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "ScholarlyArticle",
        "headline": "A Decentralized e-Voting System using Blockchain",
        "author": {
          "@type": "Person",
          "name": "Litheesh Velakaturi Rambabu"
        },
        "publisher": {
          "@type": "Organization",
          "name": "IARJSET"
        },
        "datePublished": "2024",
        "description": "A secure e-voting architecture using Ethereum blockchain combined with AI-based anomaly detection to prevent electoral fraud.",
        "url": "https://litheesh.dev/achievements"
      }}
    />
    <PageHeader
      eyebrow="Credentials"
      title="Certifications & research"
      description="Credentials I've earned and work I've published. Each card links to the original where one exists."
    />

    <section id="achievements" className="container-x">
      <SectionHeader eyebrow="Research & achievements" title="Publications & milestones" />
      <div className="grid gap-5 md:grid-cols-2">
        {achievements.map((c, i) => (
          <CredentialCard key={c.title} item={c} index={i} />
        ))}
      </div>
    </section>

    <section id="certifications" className="container-x pt-24">
      <SectionHeader eyebrow="Certifications" title="Certifications" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <CredentialCard key={c.title} item={c} index={i} />
        ))}
      </div>
    </section>

    <ContactCTA />
  </>
);

export default CredentialsPage;
