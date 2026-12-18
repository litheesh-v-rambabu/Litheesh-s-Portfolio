import SEO from "../components/SEO";
import Contact from "../components/Contact";

const ContactPage = () => (
  <>
      <SEO
        title="Contact Litheesh Velakaturi — Hire an AI & ML Engineer"
        description="Get in touch with Litheesh Velakaturi Rambabu — AI & ML Engineer based in New York, NY. Open to full-time roles, research collaborations, freelance projects, and internships. Email: vrlitheesh2002@gmail.com | Phone: +1 (716) 368-9971 | LinkedIn: litheesh-rambabu"
        keywords="hire AI ML engineer, contact Litheesh Velakaturi, AI engineer New York, machine learning freelance, LLM developer for hire, AI engineer available, recruit AI engineer, collaborate AI project"
        canonical="https://litheesh.dev/contact"
        name="Litheesh Velakaturi Rambabu"
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Litheesh Velakaturi Rambabu",
          "url": "https://litheesh.dev/contact",
          "description": "Contact page for Litheesh Velakaturi Rambabu, AI & ML Engineer based in New York, NY.",
          "mainEntity": {
            "@type": "Person",
            "name": "Litheesh Velakaturi Rambabu",
            "email": "vrlitheesh2002@gmail.com",
            "telephone": "+17163689971",
            "jobTitle": "AI & ML Engineer",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "New York",
              "addressRegion": "NY",
              "addressCountry": "US"
            }
          }
        }}
      />
    <Contact />
  </>
);

export default ContactPage;
