import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ClientsCTA = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
    ) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      tl.from(".client-cta-content", {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power3.out",
      });

      tl.fromTo(
        ".client-cta-image",
        {
          clipPath: "inset(0% 100% 0% 0%)",
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.3,
          ease: "power3.out",
        },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white pb-16 lg:pb-20"
    >
      <div className="site-container">

        <div className="grid overflow-hidden rounded-[20px] bg-[#182C46] lg:grid-cols-2">

          {/* Left Content */}
          <div className="client-cta-content flex flex-col items-start justify-center p-8 md:p-12 lg:p-14">

            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#82BC91]" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#82BC91]">
                Let's Build Together
              </span>
            </div>

            <h2 className="mb-5 font-heading text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-white md:text-[44px] lg:text-[50px]">
              Your Identity.
              <br />

              <span className="text-[#82BC91]">
                Our Craft.
              </span>
            </h2>

            <p className="mb-7 max-w-[430px] text-[15px] leading-relaxed text-white/70">
              Partner with Sai Sports India for customized
              sportswear and uniform solutions designed
              around your requirements.
            </p>

            <Link
              to="/contact"
              className="group inline-flex items-center gap-4 rounded-full bg-[#38834B] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#2C6C3D]"
            >
              Partner With Us

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

          </div>

          {/* Right Image */}
          <div className="client-cta-image relative min-h-[240px] overflow-hidden lg:min-h-[350px]">

            <img
              src="/images/machingSwing2.jpg"
              alt="Customized sportswear and apparel design"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />

          </div>

        </div>
      </div>
    </section>
  );
};

export default ClientsCTA;