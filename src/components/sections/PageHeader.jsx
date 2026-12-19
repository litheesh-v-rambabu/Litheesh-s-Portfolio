import { motion } from "framer-motion";

// Top-of-page heading for the inner pages (About, Projects, ...).
const PageHeader = ({ eyebrow, title, description, children }) => (
  <header className="container-x pb-12 pt-36 sm:pt-44">
    <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="eyebrow">
      {eyebrow}
    </motion.p>
    <motion.h1
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.06 }}
      className="mt-4 max-w-4xl font-display text-[40px] font-extrabold uppercase leading-[0.95] tracking-[-0.035em] text-white sm:text-[64px]"
    >
      {title}
    </motion.h1>
    {description && (
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="mt-5 max-w-2xl text-[16px] leading-relaxed text-secondary sm:text-[18px]"
      >
        {description}
      </motion.p>
    )}
    {children}
  </header>
);

export default PageHeader;
