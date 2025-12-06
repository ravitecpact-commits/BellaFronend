import { Link } from 'react-router-dom';
import BellaLogo from "../../assets/logo.png"
import { ArrowLeft } from '@phosphor-icons/react';


const BrazilPrivacy = () => {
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
        <h1 className="pb-4 mt-0 text-3xl font-bold text-center text-white">Brazil Privacy Notice</h1>
        <p className="mb-4 text-gray-300">Effective: September 30, 2021</p>
        <p className="mb-4 leading-relaxed text-gray-300">
          We’ve created this notice specifically for users in Brazil. Users in Brazil have certain privacy rights as specified under Brazilian law, including the Lei Geral de Proteção de Dados Pessoais (LGPD). Our Privacy Principles and the privacy controls we offer to all users are in line with these laws—this notice makes sure we cover the Brazil-specific requirements. For example, all users can request a copy of their data, request deletion, and control their privacy settings in the app. For the full picture, check out our Privacy Policy.
        </p>
        <h2 className="mb-4 text-2xl font-bold text-white">Data Controller</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          If you’re a user in Brazil, you should know that Bella Inc. is the controller of your personal information.
        </p>
        <h2 className="mb-4 text-2xl font-bold text-white">Rights of Access, Deletion, Correction, and Portability</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          You can exercise your rights of access, deletion, correction, and portability as described in the Control Over Your Information section of the Privacy Policy.
        </p>
        <h2 className="mb-4 text-2xl font-bold text-white">Bases for Using Your Information</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          Your country only allows us to use your personal information when certain conditions apply. These conditions are called “legal bases” and, at Bella, we typically rely on one of four:
        </p>
        <ul className="pl-6 mb-4 space-y-2 text-gray-300 list-disc">
          <li>
            <strong>Contract:</strong> We might use your information because you’ve entered into an agreement with us.
          </li>
          <li>
            <strong>Legitimate interest:</strong> We might use your information because we or a third party have a legitimate interest in doing so.
          </li>
          <li>
            <strong>Consent:</strong> In some cases, we’ll ask for consent to use your information for specific purposes.
          </li>
          <li>
            <strong>Legal obligation:</strong> We may be required to use your personal information to comply with the law.
          </li>
        </ul>
        <h2 className="mb-4 text-2xl font-bold text-white">Your Right to Object</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          You have the right to object to our use of your information. With many types of data, you can delete or disable it in the app. For other concerns, contact us.
        </p>
        <h2 className="mb-4 text-2xl font-bold text-white">Complaints or Questions?</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          Submit inquiries to our privacy support team or Data Protection Officer at <a href="mailto:theteamofbella@gmail.com" className="text-blue-400 underline">theteamofbella@gmail.com</a>. You can also file complaints with the Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
      </div>
    </div>
  );
};

export default BrazilPrivacy;
