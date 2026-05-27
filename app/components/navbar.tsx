export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-white/10 bg-white/80 px-12 py-5 backdrop-blur-xl">

      {/* LOGO */}

      <div className="flex items-center gap-3 cursor-pointer transition-all duration-300 hover:scale-105">

        <img
          src="/logoo.png"
          alt="logo"
          className="h-12 w-12 object-contain"
        />

        <h1 className="text-[24px] font-extrabold text-[#008060]">
          SellerMate.AI
        </h1>

      </div>

      {/* MENU */}

      <div className="flex items-center gap-12 text-[18px] font-semibold text-[#111827]">

        <p className="cursor-pointer transition-all duration-300 hover:text-[#4f7cff] hover:scale-105">
          Product
        </p>

        <p className="cursor-pointer transition-all duration-300 hover:text-[#4f7cff] hover:scale-105">
          Case Studies
        </p>

        <p className="cursor-pointer transition-all duration-300 hover:text-[#4f7cff] hover:scale-105">
          Resources
        </p>

        <p className="cursor-pointer transition-all duration-300 hover:text-[#4f7cff] hover:scale-105">
          Pricing
        </p>

        <p className="cursor-pointer transition-all duration-300 hover:text-[#4f7cff] hover:scale-105">
          Company
        </p>

      </div>

      {/* RIGHT */}

      <div className="flex items-center gap-5">

        <button className="text-[18px] font-semibold transition-all duration-300 hover:text-[#4f7cff] hover:scale-105">

          Login

        </button>

        <button className="rounded-full border border-gray-300 px-8 py-4 text-[18px] font-semibold transition-all duration-300 hover:scale-105 hover:border-[#4f7cff] hover:text-[#4f7cff]">

          Sign Up

        </button>

        <button className="rounded-full bg-[#6366f1] px-8 py-4 text-[18px] font-bold text-white transition-all duration-300 hover:scale-105 hover:bg-[#4f7cff] hover:shadow-[0_10px_40px_rgba(79,124,255,0.45)]">

          Book Demo

        </button>

      </div>

    </header>
  )
}