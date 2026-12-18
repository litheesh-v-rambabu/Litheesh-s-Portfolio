import SEO from "../components/SEO";
import PageHeader from "../components/sections/PageHeader";
import CredentialCard from "../components/sections/CredentialCard";
import ContactCTA from "../components/sections/ContactCTA";
import { achievements } from "../constants";

// ACHIEVEMENTS PAGE — Publications, awards, and milestones
const AchievementsPage = () => (
  <>
    <SEO
      title="Achievements & Publications — Litheesh Velakaturi | AI & ML Engineer"
      description="Litheesh Velakaturi Rambabu's research publications, academic awards, and professional milestones. Published in IARJSET (Vol 11, Issue 5, 2024) on Decentralized e-Voting using Blockchain and AI anomaly detection."
      keywords="Litheesh achievements, IARJSET publication, blockchain e-voting research paper, decentralized voting AI, research publication 2024, academic award AI ML, peer reviewed journal AI"
      canonical="https://litheesh.com/achievements"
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
        "url": "https://litheesh.com/achievements"
      }}
    />
    <PageHeader
      eyebrow="Achievements"
      title="Publications & milestones"
      description="Research I've published and milestones along the way. Each card links to the original where one exists."
    />

    <section className="container-x">
      <div className="grid gap-5 md:grid-cols-2">
        {achievements.map((c, i) => (
          <CredentialCard key={c.title} item={c} index={i} />
        ))}
      </div>
    </section>

    <ContactCTA />
  </>
);

export default AchievementsPage;
