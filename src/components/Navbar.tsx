import { LogIn } from "lucide-react";
import icon from "../assets/svg/app-icon.svg";
import ThemeSwitch from "./ThemeSwitch";
import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-7xl mx-auto px-4 py-3">
      <div className="flex flex-wrap justify-between items-center gap-4">
        
        {/* LEFT */}
        <div className="flex items-center gap-2">
          <img src={icon} alt="icon" className="h-10 w-10 sm:h-12 sm:w-12" />
          <p className="text-lg sm:text-2xl font-bold text-white">
            WanderLust
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3 sm:gap-6">
          <ThemeSwitch />

          <button className="hidden border px-3 py-1.5 sm:px-4 sm:py-2 rounded 
         text-white borfer-white
          text-sm sm:text-base transition-all duration-300 hover:scale-105 sm:block" onClick={()=>navigate("/login")}>
            Login
          </button>
          <LogIn className="sm:hidden text-white" onClick={()=>navigate("/login")}/>
        </div>

      </div>
    </div>
  );
};

export default Navbar;