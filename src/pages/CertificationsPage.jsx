import SEO from "../components/SEO";
import PageHeader from "../components/sections/PageHeader";
import CredentialCard from "../components/sections/CredentialCard";
import ContactCTA from "../components/sections/ContactCTA";
import { certifications } from "../constants";

// CERTIFICATIONS PAGE — Professional certificates and credentials
const CertificationsPage = () => (
  <>
    <SEO
      title="Certifications — Litheesh Velakaturi | AI & ML Engineer"
      description="Professional certifications and credentials earned by Litheesh Velakaturi Rambabu in artificial intelligence, machine learning, cloud computing, and software engineering. Demonstrating continuous learning and expertise across the AI/ML tech stack."
      keywords="Litheesh certifications, AI ML certifications, machine learning credentials, cloud computing certification, AWS certification, deep learning certificate, professional development AI engineer"
      canonical="https://litheesh.com/certifications"
      name="Litheesh Velakaturi Rambabu"
      type="article"
    />
    <PageHeader
      eyebrow="Certifications"
      title="Certifications"
      description="Credentials I've earned in AI, machine learning and cloud. Each card links to the original certificate."
    />

    <section className="container-x">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <CredentialCard key={c.title} item={c} index={i} />
        ))}
      </div>
    </section>

    <ContactCTA />
  </>
);

export default CertificationsPage;
