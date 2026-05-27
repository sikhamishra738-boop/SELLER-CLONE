export default function Pricing() {
  return (
    <section className="bg-[#f5f6f8] px-10 py-40">

      <div className="mx-auto max-w-6xl">

        {/* HEADING */}

        <div className="text-center">

          <p className="text-[18px] font-semibold tracking-[3px] text-[#6366f1]">
            FAQ
          </p>

          <h1 className="mt-6 text-[76px] font-black leading-[82px] text-[#111827]">
            Frequently Asked Questions
          </h1>

        </div>

        {/* FAQ LIST */}

        <div className="mt-24 space-y-6">

          {/* ITEM */}

          <div className="rounded-[30px] border border-[#e5e7eb] bg-white px-10 py-8 transition-all duration-300 hover:shadow-xl">

            <div className="flex items-center justify-between">

              <h2 className="text-[28px] font-bold text-[#111827]">
                How does SellerMate AI work?
              </h2>

              <div className="text-[34px] font-light text-[#111827]">
                +
              </div>

            </div>

          </div>

          {/* ITEM */}

          <div className="rounded-[30px] border border-[#e5e7eb] bg-white px-10 py-8 transition-all duration-300 hover:shadow-xl">

            <div className="flex items-center justify-between">

              <h2 className="text-[28px] font-bold text-[#111827]">
                Can I automate Amazon PPC campaigns?
              </h2>

              <div className="text-[34px] font-light text-[#111827]">
                +
              </div>

            </div>

          </div>

          {/* ITEM */}

          <div className="rounded-[30px] border border-[#e5e7eb] bg-white px-10 py-8 transition-all duration-300 hover:shadow-xl">

            <div className="flex items-center justify-between">

              <h2 className="text-[28px] font-bold text-[#111827]">
                Does it support Sponsored Products?
              </h2>

              <div className="text-[34px] font-light text-[#111827]">
                +
              </div>

            </div>

          </div>

          {/* ITEM */}

          <div className="rounded-[30px] border border-[#e5e7eb] bg-white px-10 py-8 transition-all duration-300 hover:shadow-xl">

            <div className="flex items-center justify-between">

              <h2 className="text-[28px] font-bold text-[#111827]">
                Is there a free trial available?
              </h2>

              <div className="text-[34px] font-light text-[#111827]">
                +
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}