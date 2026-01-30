import React from 'react';

const TermsAndConditions = () => {
  const lastUpdated = "October 26, 2025"; // You can dynamically set this date
  const websiteName = "vandemataramgurukulam.org"; // Replace with your website name
  const companyName = "Vande Mataram Gurukulam Trust"; // Replace with your company name
  const privacyPolicyLink = "/privacy-and-policy"; // Replace with your Privacy Policy link
  const grievanceContactName = "Madhusudhan G"; // Replace with actual name
  const grievanceContactEmail = "vmgurukulam.acc@gmail.com"; // Replace with actual email

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Main content container, now without max-width and auto-margin for full width */}
      <div className="bg-white shadow-xl rounded-lg p-8 md:p-12 lg:p-16">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6 text-center leading-tight">
          Terms and Conditions 
        </h1>
        <p className="text-lg text-gray-600 mb-10 text-center">Last Updated: {lastUpdated}</p>

        <p className="mb-6 text-lg text-gray-800 leading-relaxed">
          Welcome to <span className="font-semibold">{websiteName}</span>. The Website is owned by <span className="font-semibold">{companyName}</span>. These Terms and Conditions (“Terms”) outline the rules governing the use of the Website and any services or features available on or through the Website (“Services”). Please read the Terms carefully before using the Services. “You” means the individual accessing or using the Service, or any other person on behalf of which such individual is accessing or using the Service, as applicable.
        </p>
        <p className="mb-10 text-lg text-gray-800 leading-relaxed">
          By accessing the Services, You confirm that You accept these Terms and that You agree to comply with them. Do not continue to use the Services if You do not agree to all of the Terms. Please note that Your use of Services is also governed by the terms contained in the Website  <a href={privacyPolicyLink} className="text-blue-600 hover:underline font-medium">Privacy Policy</a>.
        </p>

        {/* Section A */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">A. INTELLECTUAL PROPERTY</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li>All content on the Website, including text, graphics, logos, images, videos, software, and designs, is the property of {companyName} or its licensors and is protected by applicable intellectual property laws.</li>
            <li>You shall not copy, reproduce, modify, distribute, or create derivative works from the Website content without our prior written consent.</li>
          </ol>
        </section>

        {/* Section B */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">B. CONTENT ON THE WEBSITE</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li>Any content on the Website is not intended to amount to advice on which You should rely. You must obtain professional or specialist advice before taking, or refraining from, any action on the basis of content on the Website.</li>
            <li>We make no representations, warranties, or guarantees, whether express or implied, that the content on the Website is accurate, complete, or up to date.</li>
          </ol>
        </section>

        {/* Section C */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">C. WEBSITE’S USE</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li>You may print or download content from the Website solely for your personal, non-commercial use. You shall not modify the paper or digital copies of any materials You have printed off or downloaded in any way, and You must not use any illustrations, photographs, video or audio sequences or any graphics separately from any accompanying text.</li>
            <li>Our status (and that of any identified contributors) as the authors of content on the Website must always be acknowledged.</li>
            <li>You shall not engage in, authorize, or facilitate any form of text or data mining, web scraping, or use of automated tools (including robots, spiders, scrapers, or algorithms) to access, copy, monitor, or republish any part of the Website.</li>
            <li>You shall not use the Website in any manner that violates applicable laws, regulations, or is unlawful or fraudulent.</li>
            <li>You shall not introduce viruses, malware, or other harmful code, or attempt unauthorized access to the Website or any connected systems. Any breach may result in immediate termination of your access and may be reported to relevant authorities.</li>
            <li>We reserve the right to suspend, restrict, or withdraw access to all or part of the Website at our discretion.</li>
            <li>If you encounter content you consider offensive, you may notify us. While we will consider requests for removal, we are under no obligation to act or respond.</li>
          </ol>
        </section>

        {/* Section D */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">D. DISCLAIMER</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li>The Website is provided “as is” and “as available” without warranties of any kind, express or implied.</li>
            <li>We do not guarantee the accuracy, completeness, or reliability of the Website content.</li>
            <li>Your use of the Website is at your own risk.</li>
          </ol>
        </section>

        {/* Section E */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">E. THIRD PARTY LINKS AND CONTENTS</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li>The Website may contain links to third-party websites or resources. These links are provided for convenience only.</li>
            <li>We do not control and are not responsible for the content, privacy policies, or practices of third-party websites.</li>
          </ol>
        </section>

        {/* Section F */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">F. LOSSES SUFFERED BY YOU</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li>We will not be liable to You for any loss or damage, whether in contract, tort (including negligence), breach of statutory duty, or otherwise, even if foreseeable, arising under or in connection with use of, or inability to use, the Website; or use of or reliance on any content displayed on the Website.</li>
            <li>In particular, We shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising from or related to the Website.</li>
          </ol>
        </section>

        {/* Section G */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">G. AMENDMENTS TO THESE TERMS</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li>We amend these Terms from time to time. Every time You wish to use the Website, it is advisable to check these Terms to ensure You understand the terms that apply at that time.</li>
            <li>In case You are linked to the Website, any amendments would be applicable to You and You agree to be bound to and follow the amended Terms.</li>
          </ol>
        </section>

        {/* Section H */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">H. TRANSFER OF RIGHTS</h2>
          <p className="text-lg text-gray-800 leading-relaxed">We may transfer Our rights and obligations under these Terms to another organisation.</p>
        </section>

        {/* Section I */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">I. GOVERNING LAW</h2>
          <p className="text-lg text-gray-800 leading-relaxed">These Terms are governed by the laws of India. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts in Bangalore.</p>
        </section>

        {/* Section J */}
        <section className="border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">J. GRIEVANCE</h2>
          <p className="text-lg text-gray-800 leading-relaxed">If You have any grievance or questions about these Terms, reach out to Us at:</p>
          <ul className="list-disc list-inside mt-4 space-y-2 text-lg text-gray-800">
            <li>Attn: <span className="font-medium">{grievanceContactName}</span></li>
            <li>Email Id: <a href={`mailto:${grievanceContactEmail}`} className="text-blue-600 hover:underline font-medium">{grievanceContactEmail}</a></li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default TermsAndConditions;