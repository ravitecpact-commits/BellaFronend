import { Link } from 'react-router-dom';
import BellaLogo from "../../assets/logo.png"
import { ArrowLeft } from '@phosphor-icons/react';

const EuropePrivacy = () => {
    return (
        <div className="flex flex-col items-center min-h-screen text-white md:p-8 bg-gradient-to-br from-gray-800 via-gray-900 to-black">
          <div className="max-w-4xl p-6 pt-0 space-y-2 bg-transparent rounded-lg shadow-lg">
          <div className="flex justify-end mt-2 ">
                <Link to={'/'} className="flex items-center gap-1 text-white group hover:underline -me-2">
                  <ArrowLeft className="transition-all duration-200 group-hover:-translate-x-1 size-5 group-hover:scale-[1.15]" weight="bold" />
                  Go back to your Be-lla
                </Link>
              </div>
        <div className="flex justify-center">

                  <img src={BellaLogo} alt="BellaLogo" className="w-36" />
                </div>
            
            <h1 className="pb-4 mt-0 text-3xl font-bold text-center text-white">EEA and UK Privacy Notice</h1>
            <p className="mb-4 text-gray-300">Effective: November 8, 2023</p>
            <p className="mb-4 leading-relaxed text-gray-300">
              This notice provides additional information for users in the European Economic Area (EEA) and the United Kingdom (UK). Users in the EEA and UK have certain privacy rights as specified under EU and UK law, including the General Data Protection Regulations (GDPR) and UK Data Protection Act 2018. Our Privacy Principles and the privacy controls we offer to all users are in line with these laws—this notice makes sure we cover the EEA and UK-specific requirements. For example, all users can request a copy of their data, request deletion, and control their privacy settings in the app. For the full picture, check out our Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Data Controller</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              If you’re a user in the EEA or UK, you should know that Bella Inc. is the controller of your personal information.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Rights of Access, Deletion, Correction, and Portability</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              You can exercise your rights of access, deletion, correction, and portability as described in the Control Over Your Information section of the Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Bases for Using Your Information</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Your country only allows us to use your personal information when certain conditions apply. These conditions are called “legal bases” and, at Bella, we typically rely on one of four:
            </p>
            <ul className="mb-4 space-y-2 text-gray-300 list-disc list-inside">
              <li><strong>Contract:</strong> For example, when you buy an On-Demand Geofilter, we need to use your information to collect payment and deliver the service.</li>
              <li><strong>Legitimate interest:</strong> To provide and improve services, protect accounts, and deliver relevant ads, while ensuring your privacy isn’t significantly impacted.</li>
              <li><strong>Consent:</strong> We may ask for consent to use your information for specific purposes, with the ability to revoke it anytime.</li>
              <li><strong>Legal obligation:</strong> To comply with the law, such as responding to valid legal requests or protecting users.</li>
            </ul>
            <h2 className="mb-4 text-2xl font-bold text-white">Your Right to Object</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              You have the right to object to our use of your information. You can delete or disable data processing features in the app or contact us for other concerns.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">International Data Transfers</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              We may transfer, store, and process your personal information in the United States and other countries. We ensure adequate transfer mechanisms, such as Standard Contractual Clauses or the EU-U.S./UK/Swiss Data Privacy Framework.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">EU-U.S./UK/Swiss Data Privacy Framework</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Bella Inc. complies with the EU-U.S. and Swiss-U.S. Data Privacy Framework Principles. Our compliance is subject to the investigatory and enforcement powers of the US Federal Trade Commission.
            </p>
            <p className="mb-4 leading-relaxed text-gray-300">
              If unresolved, you may invoke binding arbitration as described in the DPF Framework. For details, visit the <a href="https://www.dataprivacyframework.gov/" className="text-blue-400 underline">Data Privacy Framework website</a>.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Complaints or Questions?</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Submit inquiries to our privacy support team or Data Protection Officer at           <a href="mailto:theteamofbella@gmail.com" className="text-blue-400 underline">theteamofbella@gmail.com</a>.
              You may also file complaints with the data protection authority in the EEA, the ICO in the UK, or the FDPIC in Switzerland.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Representative</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Bella Inc. has appointed Bella B.V. as its EEA representative:
            </p>
            <address className="text-gray-300">
              Bella B.V.<br />
              Keizersgracht 165<br />
              1016 DP Amsterdam, The Netherlands
            </address>
          </div>
        </div>
      );
}

export default EuropePrivacy