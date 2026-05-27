export default function Chart() {
  return (

    <section className="bg-[#f5f6f8] px-10 pb-44">

      <div className="overflow-hidden rounded-[40px] border border-[#dfe4ea] bg-white shadow-sm">

        {/* TOP BAR */}

        <div className="border-b border-[#e5e7eb] px-10 py-8">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <div className="rounded-full bg-[#eef2ff] px-5 py-2 text-[16px] font-semibold text-[#4f46e5]">
                AI Agent
              </div>

              <div className="rounded-full bg-[#ecfdf5] px-5 py-2 text-[16px] font-semibold text-[#059669]">
                Deep Research
              </div>

            </div>

            <button className="rounded-full bg-[#6366f1] px-8 py-3 text-[18px] font-bold text-white">
              Run Analysis
            </button>

          </div>

        </div>

        {/* PROMPT */}

        <div className="px-10 py-12">

          <div className="rounded-[28px] border border-[#d9dee4] bg-[#f9fafb] p-8">

            <p className="text-[28px] leading-[46px] text-[#111827]">
              Analyze keyword trends for Sponsored Products campaigns and identify wasted spend opportunities with low-converting search terms.
            </p>

          </div>

          {/* TABS */}

          <div className="mt-10 flex items-center gap-8 border-b border-[#e5e7eb] pb-5">

            <button className="text-[20px] font-bold text-[#111827]">
              Recommendations
            </button>

            <button className="text-[20px] font-medium text-gray-500">
              Keywords
            </button>

            <button className="text-[20px] font-medium text-gray-500">
              Campaigns
            </button>

            <button className="text-[20px] font-medium text-gray-500">
              Reports
            </button>

          </div>

          {/* GRID */}

          <div className="mt-10 grid grid-cols-2 gap-8">

            {/* CARD */}

            <div className="rounded-[28px] bg-[#f0fdf4] p-8">

              <h3 className="text-[26px] font-bold text-[#111827]">
                Reduce Wasted Spend
              </h3>

              <p className="mt-4 text-[20px] leading-[36px] text-gray-600">
                Pause low-converting keywords with high CPC and optimize bids automatically.
              </p>

            </div>

            {/* CARD */}

            <div className="rounded-[28px] bg-[#eff6ff] p-8">

              <h3 className="text-[26px] font-bold text-[#111827]">
                Keyword Expansion
              </h3>

              <p className="mt-4 text-[20px] leading-[36px] text-gray-600">
                Discover new profitable search terms using AI-driven Amazon insights.
              </p>

            </div>

            {/* CARD */}

            <div className="rounded-[28px] bg-[#fefce8] p-8">

              <h3 className="text-[26px] font-bold text-[#111827]">
                Dayparting Strategy
              </h3>

              <p className="mt-4 text-[20px] leading-[36px] text-gray-600">
                Shift spend toward highest-converting time windows automatically.
              </p>

            </div>

            {/* CARD */}

            <div className="rounded-[28px] bg-[#faf5ff] p-8">

              <h3 className="text-[26px] font-bold text-[#111827]">
                AI Bid Optimization
              </h3>

              <p className="mt-4 text-[20px] leading-[36px] text-gray-600">
                Real-time bid changes powered by autonomous Amazon PPC agents.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}