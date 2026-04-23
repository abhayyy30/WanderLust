import Github from '../assets/svg/github.svg';
import Discord from '../assets/svg/discor.svg';

export const Footer = () => {
  return (
    <div className="bg-[#18181B]">
      <div className="max-w-7xl mx-auto px-4 py-12 text-white text-center space-y-4">
        
        <p className="text-sm sm:text-base flex flex-wrap justify-center items-center gap-2">
          Find an issue with this page?
          <a href="#" className="text-blue-500 hover:underline">
            Fix it on Github
          </a>
          <img src={Github} alt="GitHub Icon" className="h-5 w-5 sm:h-6 sm:w-6" />
        </p>

        <p className="text-sm sm:text-base flex flex-wrap justify-center items-center gap-2">
          Need help?
          <a href="#" className="text-blue-500 hover:underline">
            Contact us
          </a>
          <img src={Discord} alt="Discord Icon" className="h-5 w-5 sm:h-6 sm:w-6" />
        </p>

        <p className="text-xs sm:text-sm text-gray-400">
          © 2026 All Rights Reserved
        </p>

      </div>
    </div>
  );
};