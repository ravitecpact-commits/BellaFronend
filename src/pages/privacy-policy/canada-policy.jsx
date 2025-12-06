import { Link } from 'react-router-dom';
import BellaLogo from "../../assets/logo.png"
import { ArrowLeft } from '@phosphor-icons/react';

const CanadaPrivacy = () => {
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
        <h1 className="pb-4 mt-0 text-3xl font-bold text-center text-white">Canada Privacy Notice</h1>
        <p className="mb-4 text-gray-300">Effective: September 22, 2023</p>
        <p className="mb-4 leading-relaxed text-gray-300">
          We’ve created this notice specifically for users in Canada. Users in Canada have certain privacy rights as specified under Canadian law, including the Personal Information Protection and Electronic Documents Act (PIPEDA). Our Privacy Principles and the privacy controls we offer to all users are in line with these laws—this notice makes sure we cover the Canada-specific requirements. For example, all users can request a copy of their data, request account deletion, and control their privacy settings in the app. For the full picture, check out our Privacy Policy.
        </p>
        <h2 className="mb-4 text-2xl font-bold text-white">Data Controller</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          If you’re a user in Canada, you should know that Bella Inc. is responsible for your personal information.
        </p>
        <h2 className="mb-4 text-2xl font-bold text-white">Your Rights</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          You can exercise your rights of access and rectification as described in the Control Over Your Information section of the Privacy Policy or by contacting our Privacy Officer by using the contact information provided below.
        </p>
        <p className="mb-4 leading-relaxed text-gray-300">
          Depending on your province, you may have additional rights, including the right to control the dissemination of your personal information, the right to data portability, the right to be informed of and submit observations regarding automated decision-making, and the right to request information about data processing.
        </p>
        <p className="mb-4 leading-relaxed text-gray-300">
          We design our products and services with privacy in mind. With many types of data, we’ve provided you with the ability to simply delete it if you don’t want us processing it anymore. For other types of data, we’ve given you the ability to stop the use of your data by disabling the feature altogether. If there are other types of information you no longer agree with us processing, you can contact us.
        </p>
        <h2 className="mb-4 text-2xl font-bold text-white">Our Audience</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          Our services are not intended for — and we don’t direct them to — anyone under 13 (or such greater age required in your province for you to be authorized to register for and use our services without parental approval). And that’s why we do not knowingly collect personal information from anyone under this age.
        </p>
        <h2 className="mb-4 text-2xl font-bold text-white">International Data Transfers</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          To provide our services to you, we may collect your personal information from, transfer it to, and store and process it, with Bella Inc. family of companies, and certain third-party service providers to perform functions on behalf of Bella as described here, in the United States and other jurisdictions outside of where you live. Whenever we share information outside of where you live, we ensure that the transfer complies with your local law so that your personal information is adequately protected. While such information is outside of your jurisdiction of residence, it is subject to the laws of the jurisdiction in which it is held, and may be subject to disclosure to the governments, courts or law enforcement or regulatory agencies of such other jurisdiction, pursuant to local laws.
        </p>
        <h2 className="mb-4 text-2xl font-bold text-white">Cookies</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          Like most online services and mobile applications, we may use cookies and other technologies, such as web beacons, web storage, and unique advertising identifiers, to collect information about your activity, browser, and device. To learn more about how we and our partners use cookies on our services and your choices, please check out the Information Collected by Cookies and Other Technologies section of the Privacy Policy.
        </p>
        <h2 className="mb-4 text-2xl font-bold text-white">Complaints or Questions?</h2>
        <p className="mb-4 leading-relaxed text-gray-300">
          We want you to know that you can submit any inquiries or complaints to our privacy support team or our Privacy Officer at 
          <a href="mailto:theteamofbella@gmail.com" className="text-blue-400 underline">theteamofbella@gmail.com</a>.
           You also have the right to file a complaint with the Office of the Privacy Commissioner of Canada or your local privacy commissioner.
        </p>
      </div>
    </div>
  );
};

export default CanadaPrivacy;
