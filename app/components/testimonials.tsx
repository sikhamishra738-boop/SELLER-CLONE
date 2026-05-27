export default function Testimonials() {
  return (
    <section className="bg-[#f5f6f8] px-10 py-40">

      <div className="mx-auto max-w-7xl text-center">

        <p className="text-[18px] font-semibold tracking-[3px] text-[#6366f1]">
          TESTIMONIALS
        </p>

        <h2 className="mt-6 text-[76px] font-black leading-[82px] text-[#111827]">
          Loved By Brands
        </h2>

        <div className="mt-24 grid gap-10 md:grid-cols-3">

          {/* CARD 1 */}

          <div className="float-animation rounded-[34px] border border-[#e5e7eb] bg-white p-10 text-left transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

            <div className="mb-6 text-yellow-400 text-[24px]">
              ★★★★★
            </div>

            <p className="text-[24px] leading-[42px] text-gray-600">
              “Amazing AI platform for scaling our Amazon ads.”
            </p>

            <div className="mt-10">

              <h3 className="text-[26px] font-bold text-[#111827]">
                John Carter
              </h3>

              <p className="mt-2 text-[18px] text-gray-500">
                Ecommerce Founder
              </p>

            </div>

          </div>

          {/* CARD 2 */}

          <div className="float-animation rounded-[34px] border border-[#e5e7eb] bg-white p-10 text-left transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

            <div className="mb-6 text-yellow-400 text-[24px]">
              ★★★★★
            </div>

            <p className="text-[24px] leading-[42px] text-gray-600">
              “Revenue increased massively after automation.”
            </p>

            <div className="mt-10">

              <h3 className="text-[26px] font-bold text-[#111827]">
                Sarah Smith
              </h3>

              <p className="mt-2 text-[18px] text-gray-500">
                Brand Owner
              </p>

            </div>

          </div>

          {/* CARD 3 */}

          <div className="float-animation rounded-[34px] border border-[#e5e7eb] bg-white p-10 text-left transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">

            <div className="mb-6 text-yellow-400 text-[24px]">
              ★★★★★
            </div>

            <p className="text-[24px] leading-[42px] text-gray-600">
              “Best analytics dashboard we have ever used.”
            </p>

            <div className="mt-10">

              <h3 className="text-[26px] font-bold text-[#111827]">
                Michael Lee
              </h3>

              <p className="mt-2 text-[18px] text-gray-500">
                Marketing Director
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}