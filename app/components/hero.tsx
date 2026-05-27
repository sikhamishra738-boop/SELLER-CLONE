import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative h-[930px] w-full overflow-hidden">

      {/* BACKGROUND IMAGE */}

      <Image
        src="/heroo.jpg"
        alt="Hero"
        fill
        priority
        className="object-cover scale-110 brightness-[0.52]"
      />

      {/* DARK OVERLAY */}

      <div className="absolute inset-0 bg-black/40"></div>

      {/* CONTENT */}

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">

        {/* HEADING */}

        <h1 className="max-w-[1320px] text-[68px] font-black leading-[78px] tracking-[-3px] text-white">

          The Amazon PPC Platform

          <br />

          Built for Serious Growth

        </h1>

        {/* SUBTEXT */}

        <p className="mt-12 max-w-[1320px] px-10 text-[19px] leading-[42px] text-white/80">

          Stop reacting to last week's data. SellerMate automates your Amazon advertising in realtime — so bids adjust by the hour, waste gets cut automatically, and every decision is grounded in your actual account numbers.

        </p>

        {/* BUTTONS */}

        <div className="mt-14 flex items-center gap-5">

          <button className="rounded-full bg-[#4f7cff] px-10 py-4 text-[18px] font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_60px_rgba(79,124,255,0.45)]">

            Start Free. Stay Free

          </button>

          <button className="rounded-full border border-white/20 bg-white/10 px-10 py-4 text-[18px] font-bold text-white backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:bg-white/20">

            Demo Account

          </button>

        </div>

        {/* TRUSTED */}

        <p className="mt-24 text-[16px] tracking-[1px] text-white/60">

          Trusted by 2,000+ brands and agencies across 20+ countries

        </p>

        {/* MOVING LOGOS */}

        <div className="mt-10 w-full overflow-hidden">

          <div className="marquee flex items-center gap-24 whitespace-nowrap">

            <h1 className="text-[38px] font-black text-white/80">
              BM
            </h1>

            <h1 className="text-[38px] font-black text-white/80">
              simpliworks
            </h1>

            <h1 className="text-[52px] font-black text-white/80">
              MARS
            </h1>

            <h1 className="text-[34px] font-black text-white/80">
              Arvanza
            </h1>

            <h1 className="text-[34px] font-black text-white/80">
              DOT&KEY
            </h1>

            <h1 className="text-[38px] font-black text-white/80">
              adsify.
            </h1>

            <h1 className="text-[38px] font-black text-white/80">
              BM
            </h1>

            <h1 className="text-[38px] font-black text-white/80">
              simpliworks
            </h1>

            <h1 className="text-[52px] font-black text-white/80">
              MARS
            </h1>

            <h1 className="text-[34px] font-black text-white/80">
              Arvanza
            </h1>

            <h1 className="text-[34px] font-black text-white/80">
              DOT&KEY
            </h1>

            <h1 className="text-[38px] font-black text-white/80">
              adsify.
            </h1>

          </div>

        </div>

      </div>

    </section>
  )
}