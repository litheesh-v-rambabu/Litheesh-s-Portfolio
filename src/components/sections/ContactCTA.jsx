import HomeContact from "../home/HomeContact";

// Closing contact section at the bottom of the inner pages. It is the same
// block as the home page's contact section, so every page ends the same way.
const ContactCTA = () => (
  <section className="container-x py-20 sm:py-28">
    <HomeContact />
  </section>
);

export default ContactCTA;
