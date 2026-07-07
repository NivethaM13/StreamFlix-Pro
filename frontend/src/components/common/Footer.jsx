import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 mt-20">
      <div className="max-w-7xl mx-auto px-8 py-12">

        <h2 className="text-3xl font-bold text-red-600">
          StreamFlix Pro
        </h2>

        <p className="text-gray-400 mt-4 max-w-xl">
          Unlimited movies, TV shows and premium entertainment.
          Watch anywhere. Cancel anytime.
        </p>

        <div className="flex gap-6 text-2xl mt-8 text-gray-300">
          <FaFacebook className="hover:text-red-600 cursor-pointer" />
          <FaInstagram className="hover:text-red-600 cursor-pointer" />
          <FaTwitter className="hover:text-red-600 cursor-pointer" />
          <FaYoutube className="hover:text-red-600 cursor-pointer" />
        </div>

        <div className="border-t border-zinc-800 mt-10 pt-6 text-gray-500 text-sm">
          © 2026 StreamFlix Pro. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;