export default function Footer() {
  return (
    <footer className="bg-black px-10 pt-32 pb-16 text-white">

      <div className="mx-auto max-w-7xl">

        {/* TOP */}

        <div className="flex items-center justify-between border-b border-white/10 pb-16">

          {/* LEFT */}

          <div>

            <h1 className="text-[52px] font-black">
              SellerMate.AI
            </h1>

            <p className="mt-5 max-w-[520px] text-[22px] leading-[38px] text-white/60">
              AI-powered Amazon PPC automation platform for brands and agencies.
            </p>

          </div>

          {/* RIGHT */}

          <div className="flex items-center gap-4">

            <input
              type="text"
              placeholder="Enter your email"
              className="h-[70px] w-[380px] rounded-full border border-white/10 bg-white/5 px-8 text-[18px] outline-none"
            />

            <button className="rounded-full bg-[#6366f1] px-10 py-5 text-[18px] font-bold text-white transition-all duration-300 hover:scale-105">
              Subscribe
            </button>

          </div>

        </div>

        {/* LINKS */}

        <div className="grid grid-cols-4 gap-16 pt-20">

          {/* COL */}

          <div>

            <h2 className="text-[18px] font-bold uppercase tracking-[2px] text-white">
              Product
            </h2>

            <div className="mt-8 space-y-5 text-[18px] text-white/60">

              <p>AI Automation</p>
              <p>Analytics</p>
              <p>Keyword Research</p>
              <p>Campaign Manager</p>

            </div>

          </div>

          {/* COL */}

          <div>

            <h2 className="text-[18px] font-bold uppercase tracking-[2px] text-white">
              Resources
            </h2>

            <div className="mt-8 space-y-5 text-[18px] text-white/60">

              <p>Blog</p>
              <p>Case Studies</p>
              <p>Help Center</p>
              <p>Guides</p>

            </div>

          </div>

          {/* COL */}

          <div>

            <h2 className="text-[18px] font-bold uppercase tracking-[2px] text-white">
              Company
            </h2>

            <div className="mt-8 space-y-5 text-[18px] text-white/60">

              <p>About</p>
              <p>Careers</p>
              <p>Contact</p>
              <p>Partners</p>

            </div>

          </div>

          {/* COL */}

          <div>

            <h2 className="text-[18px] font-bold uppercase tracking-[2px] text-white">
              Legal
            </h2>

            <div className="mt-8 space-y-5 text-[18px] text-white/60">

              <p>Privacy Policy</p>
              <p>Terms of Service</p>
              <p>Cookies</p>

            </div>

          </div>

        </div>

        {/* BOTTOM */}

        <div className="mt-20 border-t border-white/10 pt-10 text-center text-[18px] text-white/40">

          © 2026 SellerMate.AI — All rights reserved.

        </div>

      </div>

    </footer>
  )
}