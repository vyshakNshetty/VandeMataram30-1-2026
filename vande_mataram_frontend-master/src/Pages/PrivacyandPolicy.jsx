import React from 'react';

const PrivacyPolicy = () => {
  const websiteName = "vandemataramgurukulam.org"; // Replace with your website name
  const companyName = "Vande Mataram Gurukulam Trust"; // Replace with your company name
  const companyAddress = "  #39, 3rd Model House Street, N R Colony, Basavanagudi, Bengaluru South, Bengaluru - 560004"
  const termsAndConditionsLink = "/terms-conditions"; // Replace with your Terms and Conditions link
  const grievanceContactName = "Madhusudhan G"; // Replace with actual name
  const grievanceContactEmail = "vmgurukulam.acc@gmail.com"; // Replace with actual email

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow-xl rounded-lg p-8 md:p-12 lg:p-16">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6 text-center leading-tight">
          Website Privacy Policy
        </h1>
        <p className="text-lg text-gray-600 mb-10 text-center">Last Updated: October 26, 2025</p> {/* You can make this dynamic */}

        {/* Section 1: Who we are */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">1. Who we are</h2>
          <p className="mb-4 text-lg text-gray-800 leading-relaxed">
            The website <span className="font-semibold">{websiteName}</span> is owned by <span className="font-semibold">{companyName}</span>. We are registered in India under Indian Trust Act 1882 and have our registered office at  <span className="font-semibold"> {companyAddress}</span>.
          </p>
        </section>

        {/* Section 2: What is in this Policy and where does it apply? */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">2. What is in this Policy and where does it apply?</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li>This Privacy Policy (“Policy”) explains the types of information we collect from you or that you provide when you access or use our Website, as well as how we collect, use, store, protect, and disclose that information. It applies to information collected through the Website and through emails, text messages, and other electronic communications between you and us. This Policy does not apply to information collected offline or through other channels, including any other websites operated by us or through third-party applications, websites, or content that may be accessible via the Website.</li>
            <li>By accessing or using the Website, you agree to the terms of this Policy. If you do not agree with any part of it, please refrain from using the Website.</li>
          </ol>
        </section>

        {/* Section 3: Other terms that may apply to you */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">3. Other terms that may apply to you</h2>
          <p className="mb-4 text-lg text-gray-800 leading-relaxed">
            Please note that your use of the Website is also governed by the <a href={termsAndConditionsLink} className="text-blue-600 hover:underline font-medium">Terms and Conditions</a>.
          </p>
        </section>

        {/* Section 4: Updates to this Policy */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">4. Updates to this Policy</h2>
          <p className="mb-4 text-lg text-gray-800 leading-relaxed">
            We may amend this Policy from time to time. Every time you wish to use the Website, it is advisable that you check this Policy to ensure you understand the terms that apply at that time.
          </p>
        </section>

        {/* Section 5: Information we collect */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">5. Information we collect</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li><span className="font-semibold">Personal Information:</span> Name, email address, phone number, postal address, company name, and any other information you voluntarily provide through forms or communication.</li>
            <li><span className="font-semibold">Automatically Collected Information:</span> When you visit our website, we may collect your IP address, browser type, device details, operating system, referring URLs, and information on how you use our site through cookies or analytics tools.</li>
          </ol>
        </section>

        {/* Section 6: Use of cookies */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">6. Use of cookies</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li>We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and personalize content. You can control cookie preferences through your browser settings.</li>
          </ol>
        </section>

        {/* Section 7: Use and Disclosure of Information */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">7. Use and Disclosure of Information</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li>To operate, present, and maintain our Website and its content.</li>
            <li>To provide you with information, content, products, or services that you request from us.</li>
            <li>To fulfil the purpose for which you provide such information or any other purpose disclosed to you at the time of collection.</li>
            <li>To enable your participation in interactive features of our Website, where applicable.</li>
            <li>For any other purpose with your prior consent.</li>
            <li>We do not rent, sell, or otherwise share your personal information except as described in this Policy. We will not disclose any personally identifiable information to third parties without your consent.</li>
            <li>We may share aggregated or anonymised user information with third parties for purposes such as improving our offerings, conducting internal training, or enhancing user experience.</li>
            <li>We may disclose your personal information, to the extent necessary:
              <ul className="list-disc list-inside ml-8 space-y-2 text-lg text-gray-800 mt-2">
                <li>(a) to comply with applicable laws or lawful requests;</li>
                <li>(b) to protect our rights, property, or the rights of others, including enforcement of our policies; or</li>
                <li>(c) in emergencies to protect personal safety.</li>
              </ul>
              In such circumstances, we may not be able to notify you in advance.
            </li>
          </ol>
        </section>

        {/* Section 8: Storage and security of information */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">8. Storage and security of information</h2>
          <ol className="list-decimal list-inside space-y-4 text-lg text-gray-800">
            <li>We implement reasonable administrative, technical, and physical safeguards to protect personal information from unauthorized access, disclosure, or misuse. However, please understand that no electronic storage of data, or transmission of data over the internet or any other public network can be guaranteed to be 100% secure. By using the Website, you agree that we will have no liability for disclosure of your information due to errors in transmission or unauthorized acts of third parties.</li>
          </ol>
        </section>

        {/* Section 9: What about disputes? */}
        <section className="mb-12 border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">9. What about disputes?</h2>
          <p className="mb-4 text-lg text-gray-800 leading-relaxed">
            These Terms are governed by the laws of India. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts in Bangalore.
          </p>
        </section>

        {/* Section 10: Someone to contact in case you have a grievance */}
        <section className="border-t pt-8 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">10. Someone to contact in case you have a grievance</h2>
          <p className="mb-4 text-lg text-gray-800 leading-relaxed">
            Attn: <span className="font-medium">{grievanceContactName}</span>
          </p>
          <p className="text-lg text-gray-800 leading-relaxed">
            Email Id: <a href={`mailto:${grievanceContactEmail}`} className="text-blue-600 hover:underline font-medium">{grievanceContactEmail}</a>
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;