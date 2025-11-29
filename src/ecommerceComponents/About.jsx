import React from 'react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <section className="py-24 relative bg-[#FFFFFF]">
      <div className="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
        <div className="w-full justify-start items-center gap-12 grid lg:grid-cols-2 grid-cols-1">
          {/* Left Section - Images */}
          <div className="w-full justify-center items-start gap-6 grid sm:grid-cols-2 grid-cols-1 lg:order-first order-last">
            <div className="pt-24 lg:justify-center sm:justify-end justify-start items-start gap-2.5 flex">
              <img
                className="rounded-xl object-cover"
                src="/about1.jpeg"
                alt="about us product"
              />
            </div>
            <img
              className="sm:ml-0 ml-auto rounded-xl object-cover"
              src="/about2.jpeg"
              alt="cosmetics showcase"
            />
          </div>

          {/* Right Section - Content */}
          <div className="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
            <div className="w-full flex-col justify-center items-start gap-8 flex">
              <div className="w-full flex-col justify-start lg:items-start items-center gap-3 flex">
                <h2 className="text-gray-900 text-4xl font-bold leading-normal lg:text-start text-center">
                  Beauty That Inspires Confidence
                </h2>

                {/* About Content */}
                <div className="text-gray-500 text-base font-normal leading-relaxed space-y-5 lg:text-start text-center">
                  <p>
                    Every journey has its storms, and ours was no different. Our
                    brand was not born in comfort, but in the midst of challenges
                    that tested every ounce of strength and vision our founders had.
                    Those difficult times did not break us — they shaped us. They
                    taught us resilience, carved our character, and inspired the
                    belief that true beauty is not just about appearance, but about
                    standing tall despite adversity.
                  </p>

                  <p>
                    From those experiences, our brand was born — a symbol of
                    strength, authenticity, and transformation. Guided by high
                    motivation and effective management, our founders laid down a
                    simple philosophy: beauty should be pure, ethical, and
                    empowering. We don’t create products just to look good; we
                    create them to make people feel strong, confident, and
                    celebrated in their own skin.
                  </p>

                  <p className="font-semibold text-gray-900">
                    Our Promise of Purity
                  </p>
                  <p>
                    At the heart of our creations lies an unwavering commitment to
                    quality. We source only high-quality, all-herbal ingredients
                    from trusted growers and suppliers who share our values. Every
                    herb, every extract, every element is carefully chosen for its
                    proven benefits and natural potency. We believe that nature
                    holds the best answers for beauty, and through science-backed
                    methods, we unlock that power for you.
                  </p>

                  <p className="font-semibold text-gray-900">Crafted With Care</p>
                  <p>
                    Each product is more than a formula — it’s a result of
                    expertise, patience, and precision. Our dedicated team of
                    experts works tirelessly to curate products through multiple
                    layers of testing. From initial ingredient selection to the
                    final finished product, every stage is overseen with care to
                    ensure the highest safety, efficacy, and performance standards.
                    Only when a product passes our rigorous standards does it earn
                    a place in your hands.
                  </p>

                  <p className="font-semibold text-gray-900">Beyond Beauty</p>
                  <p>
                    We believe cosmetics are more than enhancements; they are tools
                    of self-expression and confidence. When you use our products,
                    we want you to feel more than beautiful — we want you to feel
                    authentic, strong, and unstoppable. That’s why we remain
                    committed not just to results, but to creating a conscious,
                    transparent, and sustainable beauty ecosystem.
                  </p>

                  <p className="font-semibold text-gray-900">Looking Ahead</p>
                  <p>
                    Today, we are proud to be a brand that stands on solid ground,
                    built not just on products, but on a purpose. Every challenge
                    we’ve overcome is a reminder of why we exist: to help people
                    embrace their uniqueness, honor their strength, and celebrate
                    their natural beauty.
                  </p>

                  <p>
                    This is only the beginning. With innovation, passion, and an
                    unshakable commitment to our values, we continue to evolve —
                    crafting beauty that lasts, inspires, and empowers.
                  </p>

                  <p>
                    For any questions, support, or collaborations, we’d love to
                    hear from you. Please connect with us at{" "}
                    <span className="font-semibold text-[#c52a3d]">
                      support@selenecare.in
                    </span>
                  </p>
                </div>
              </div>

              {/* Stats Section */}
              <div className="w-full lg:justify-start justify-center items-center sm:gap-10 gap-5 inline-flex">
                <div className="flex-col justify-start items-start inline-flex">
                  <h3 className="text-gray-900 text-4xl font-bold leading-normal">
                    5+
                  </h3>
                  <h6 className="text-gray-500 text-base font-normal leading-relaxed">
                    Years Serving Beauty Lovers
                  </h6>
                </div>
                <div className="flex-col justify-start items-start inline-flex">
                  <h4 className="text-gray-900 text-4xl font-bold leading-normal">
                    2000+
                  </h4>
                  <h6 className="text-gray-500 text-base font-normal leading-relaxed">
                    Orders Delivered
                  </h6>
                </div>
                <div className="flex-col justify-start items-start inline-flex">
                  <h4 className="text-gray-900 text-4xl font-bold leading-normal">
                    1000+
                  </h4>
                  <h6 className="text-gray-500 text-base font-normal leading-relaxed">
                    Happy Customers
                  </h6>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <Link
              to="/"
              className="sm:w-fit w-full px-3.5 py-2 justify-center items-center flex"
            >
              <span className="px-4 py-1.5 rounded text-sm border transition bg-gray-100 hover:text-white text-[#c52a3d] border-[#c52a3d] hover:bg-[#c52a3d]">
                Shop Now
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
