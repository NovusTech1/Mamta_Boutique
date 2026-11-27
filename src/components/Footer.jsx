export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E8DEC8] py-8 mt-12 w-full">
      <div className="max-w-6xl mx-auto px-4 md:px-8 text-center flex flex-col items-center">
        <p className="text-xs text-gray-400 mb-2">© {new Date().getFullYear()} Mamta Boutique. All rights reserved.</p>
        <p className="text-xs text-gray-500">
          Designed & Developed by <a href="https://novustech.vercel.app/" target="_blank" rel="noopener noreferrer" className="font-bold text-[#B58E4C] hover:text-[#7A1C24] transition-colors uppercase tracking-widest ml-1">NovusTech</a>
        </p>
      </div>
    </footer>
  );
}
