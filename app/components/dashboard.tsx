export default function Dashboard() {
  return (

    <section className="bg-[#f5f6f8]">

      {/* STATS */}

      <div className="grid grid-cols-5 border-y border-[#e5e7eb] bg-[#f7f7f8]">

        <div className="py-16 text-center">
          <h1 className="text-[64px] font-black text-[#0f172a]">
            1,000+
          </h1>

          <p className="mt-3 text-[24px] text-gray-500">
            Brands & Agencies
          </p>
        </div>

        <div className="py-16 text-center">
          <h1 className="text-[64px] font-black text-[#0f172a]">
            $1B+
          </h1>

          <p className="mt-3 text-[24px] text-gray-500">
            Ad Spend Managed
          </p>
        </div>

        <div className="py-16 text-center">
          <h1 className="text-[64px] font-black text-[#0f172a]">
            $10B+
          </h1>

          <p className="mt-3 text-[24px] text-gray-500">
            Sales Optimized
          </p>
        </div>

        <div className="py-16 text-center">
          <h1 className="text-[64px] font-black text-[#0f172a]">
            20+
          </h1>

          <p className="mt-3 text-[24px] text-gray-500">
            Countries
          </p>
        </div>

        <div className="py-16 text-center">
          <h1 className="text-[64px] font-black text-[#0f172a]">
            4.8/5
          </h1>

          <p className="mt-3 text-[24px] text-gray-500">
            Amazon Appstore
          </p>
        </div>

      </div>

      {/* TESTIMONIALS */}

      <div className="px-10 py-40">

        <h1 className="text-center text-[76px] font-black text-[#0f172a]">
          What advertisers are saying
        </h1>

        <div className="mt-24 grid grid-cols-3 gap-10">

          {/* CARD 1 */}

          <div className="rounded-[34px] border border-[#e5e7eb] bg-white p-14">

            <div className="text-[28px] text-yellow-400">
              ★★★★★
            </div>

            <p className="mt-10 text-[28px] leading-[48px] text-gray-700">
              “For every nickel I spent, I got a thousand dollars' worth of value. SellerMate.AI helped us reduce TACoS by 55%.”
            </p>

            <h3 className="mt-14 text-[30px] font-bold text-[#111827]">
              Don Winkler
            </h3>

            <p className="mt-2 text-[22px] text-gray-500">
              Owner, Ted's Sterling Magic
            </p>

          </div>

          {/* CARD 2 */}

          <div className="rounded-[34px] border border-[#e5e7eb] bg-white p-14">

            <div className="text-[28px] text-yellow-400">
              ★★★★★
            </div>

            <p className="mt-10 text-[28px] leading-[48px] text-gray-700">
              “With SellerMate.AI, our team saved hours every week and saw a 41% growth in daily ad sales.”
            </p>

            <h3 className="mt-14 text-[30px] font-bold text-[#111827]">
              Neema Guivian
            </h3>

            <p className="mt-2 text-[22px] text-gray-500">
              Founder & CEO, Arvanza Consulting
            </p>

          </div>

          {/* CARD 3 */}

          <div className="rounded-[34px] border border-[#e5e7eb] bg-white p-14">

            <div className="text-[28px] text-yellow-400">
              ★★★★★
            </div>

            <p className="mt-10 text-[28px] leading-[48px] text-gray-700">
              “My ads consistently rank higher without me constantly tweaking bids.”
            </p>

            <h3 className="mt-14 text-[30px] font-bold text-[#111827]">
              Ashwini Singh
            </h3>

            <p className="mt-2 text-[22px] text-gray-500">
              CEO, Smartivity
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}