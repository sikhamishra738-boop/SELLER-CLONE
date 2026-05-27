export default function Features() {
  return (

    <section className="bg-[#f5f6f8] px-10 pb-40">

      {/* DARK CTA */}

      <div className="rounded-[38px] bg-[#07111f] px-20 py-20">

        <div className="flex items-center justify-between">

          <div>

            <h1 className="max-w-[850px] text-[64px] font-black leading-[76px] text-white">
              Amazon PPC Management. AI-Powered. Expert-Guided.
            </h1>

            <p className="mt-8 max-w-[760px] text-[24px] leading-[40px] text-white/70">
              Access the most advanced advertising tech and Amazon PPC experts — all in one platform.
            </p>

            {/* CHECKS */}

            <div className="mt-10 flex gap-10">

              <div className="flex items-center gap-3">
                <div className="h-4 w-4 rounded-full bg-green-400"></div>

                <p className="text-[20px] text-white">
                  AI Automation
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-4 w-4 rounded-full bg-green-400"></div>

                <p className="text-[20px] text-white">
                  PPC Experts
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-4 w-4 rounded-full bg-green-400"></div>

                <p className="text-[20px] text-white">
                  24/7 Optimization
                </p>
              </div>

            </div>

          </div>

          {/* BUTTON */}

          <button className="rounded-full bg-[#14b86e] px-12 py-5 text-[22px] font-bold text-white">
            Book Demo
          </button>

        </div>

      </div>

      {/* HEADING */}

      <div className="pt-44 text-center">

        <div className="inline-flex rounded-full border border-[#d7dce2] bg-white px-7 py-3">

          <p className="text-[18px] font-semibold text-[#111827]">
            ✨ AI-Powered Amazon Advertising
          </p>

        </div>

        <h1 className="mx-auto mt-10 max-w-[1200px] text-[78px] font-black leading-[92px] text-[#0f172a]">
          AI agents that actually understand Amazon advertising
        </h1>

        <p className="mx-auto mt-10 max-w-[1100px] text-[28px] leading-[48px] text-gray-500">
          SellerMate uses autonomous AI agents trained on billions in Amazon ad spend to optimize campaigns in real time.
        </p>

        {/* SMALL TAGS */}

        <div className="mt-12 flex items-center justify-center gap-5">

          <div className="rounded-full border border-[#d9dee4] bg-white px-7 py-3 text-[18px] font-semibold">
            Real-Time Automation
          </div>

          <div className="rounded-full border border-[#d9dee4] bg-white px-7 py-3 text-[18px] font-semibold">
            AI Insights
          </div>

          <div className="rounded-full border border-[#d9dee4] bg-white px-7 py-3 text-[18px] font-semibold">
            Keyword Intelligence
          </div>

        </div>

        {/* BUTTONS */}

        <div className="mt-14 flex items-center justify-center gap-6">

          <button className="rounded-full bg-[#6366f1] px-12 py-5 text-[22px] font-bold text-white">
            Start Free
          </button>

          <button className="rounded-full border border-[#d9dee4] bg-white px-12 py-5 text-[22px] font-bold text-[#111827]">
            Book Demo
          </button>

        </div>

      </div>

    </section>
  )
}