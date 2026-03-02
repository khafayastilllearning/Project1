import Dropdowns from "./Dropdowns";
import Logo from "../assets/logo.png"
import "../index.css"

export default function Navbar() {
  return (
    <nav className="w-full bg-[#12121a] backdrop-blur-xl shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <h1 className="text-xl font-bold text-gray-800">
          <div className="flex flex-row justify-center items-center gap-2">
            <div className="h-[40px] w-[40px] bg-yellow-400 justify-center items-center flex rounded-lg p-2">
              <img src={Logo} className="object-fit">
              </img>
            </div>
            <h1 className="font-cormorant text-2xl font-bold"><span className="text-white">Abso</span><span className="text-yellow-500">Nema</span></h1>
          </div>
        </h1>

        {/* Menu Desktop */}
        <ul className="hidden">
          <li className="hover:text-black cursor-pointer">Home</li>
          <li className="hover:text-black cursor-pointer">About</li>
          <li className="hover:text-black cursor-pointer">Contact</li>
        </ul>

        {/* Button */}
        <button className="hidden">
          Login
        </button>

        {/* Hamburger Mobile */}
        <div className="">
            <Dropdowns />
        </div>

      </div>
    </nav>
  );
}