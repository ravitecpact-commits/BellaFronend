import { Link } from 'react-router-dom';
import BellaLogo from "../../assets/logo.png"
import { ArrowLeft } from '@phosphor-icons/react';


const MexicoPrivacy = () => {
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
            <h1 className="pb-4 mt-0 text-3xl font-bold text-center text-white">Mexico Privacy Notice</h1>
            <p className="mb-4 text-gray-300">Effective: September 30, 2021</p>
            <p className="mb-4 leading-relaxed text-gray-300">
              We’ve created this notice specifically for users in Mexico. Users in Mexico have certain privacy rights as specified under Mexican law, including the <em>Ley Federal de Protección de Datos Personales en Posesión de los Particulares</em>. Our Privacy Principles and the privacy controls we offer to all users are in line with these laws—this notice makes sure we cover the Mexico-specific requirements. For example, all users can request a copy of their data, request deletion, and control their privacy settings in the app. For the full picture, check out our Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Data Controller</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              If you’re a user in Mexico, you should know that Bella Inc., located at:
            </p>
            <address className="mb-4 text-gray-300">
              3000 31st Street<br />
              Santa Monica, California 90405
            </address>
            <p className="mb-4 leading-relaxed text-gray-300">is the controller of your personal information.</p>
            <h2 className="mb-4 text-2xl font-bold text-white">Rights of Access, Rectification, and Cancellation</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              You can exercise your rights of access, rectification, and cancellation as described in the Control Over Your Information section of the Privacy Policy.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Your Right to Object or Challenge</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              You have the right to object to or challenge our use of your information. With many types of data, we’ve provided you with the ability to simply delete it if you don’t want us processing it anymore. For other types of data, we’ve given you the ability to stop the use of your data by disabling the feature altogether. You can do these things in the app. If there are other types of information you don’t agree with us processing, you can contact us.
            </p>
            <h2 className="mb-4 text-2xl font-bold text-white">Cookies</h2>
            <p className="mb-4 leading-relaxed text-gray-300">
              Like most online services and mobile applications, we may use cookies and other technologies, such as web beacons, web storage, and unique advertising identifiers, to collect information about your activity, browser, and device. To learn more about how we and our partners use cookies on our services and your choices, please check out the <a href="#" className="text-blue-400 underline">Information Collected by Cookies and Other Technologies</a> section of the Privacy Policy.
            </p>
          </div>
        </div>
      );
}

export default MexicoPrivacy