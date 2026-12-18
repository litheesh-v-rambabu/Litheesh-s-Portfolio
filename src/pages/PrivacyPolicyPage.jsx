import React from 'react';
import SEO from '../components/SEO';

const PrivacyPolicyPage = () => {
  return (
    <>
      <SEO
        title="Privacy Policy — Litheesh Velakaturi Portfolio"
        description="Learn how litheesh.dev collects, uses, and protects your personal data when you visit this AI & ML engineer portfolio website."
        canonical="https://litheesh.dev/privacy-policy"
        robots="noindex, follow"
      />
      <div className="container-x max-w-3xl pb-24 pt-36 sm:pt-44">
        <p className="eyebrow">Legal</p>
        <h1 className="heading mt-3">Privacy Policy</h1>
        <div className="mt-8 text-secondary text-[16px] leading-relaxed space-y-4">
          <p>Effective Date: October 18, 2025</p>
          <p>Welcome to litheesh.com. This privacy policy explains how I collect, use, and protect the personal information you provide when you visit my portfolio.</p>
          
          <h2 className="text-white text-2xl font-bold pt-4">Information I Collect</h2>
          <p>When you visit this website, I may collect the following information for analytics purposes:</p>
          <ul className="list-disc list-inside space-y-2 pl-4">
            <li>Your IP address and general geographic location.</li>
            <li>Information about your browser, network provider, and device.</li>
            <li>The pages you visit on this site and the time of your visit.</li>
            <li>The website that referred you to my portfolio.</li>
          </ul>

          <h2 className="text-white text-2xl font-bold pt-4">How I Use Your Information</h2>
          <p>The data collected is used solely for the purpose of understanding website traffic and improving the user experience on my portfolio. It helps me understand which pages are popular and where my visitors are coming from.</p>
          
          <h2 className="text-white text-2xl font-bold pt-4">Contact Form Data</h2>
          <p>If you choose to contact me via the contact form, the name, email, and message you provide are sent to me by email so I can respond to your inquiry. This information is not stored in a database.</p>

           <h2 className="text-white text-2xl font-bold pt-4">Your Rights</h2>
          <p>You have the right to request access to or deletion of your personal data. Please contact me if you wish to do so.</p>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicyPage;
