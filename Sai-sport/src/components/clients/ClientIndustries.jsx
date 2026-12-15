import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  GraduationCap,
  ShieldCheck,
  HeartPulse,
  ArrowUpRight,
} from "lucide-react";

import { industries } from "../../data/clientsData";

gsap.registerPlugin(ScrollTrigger);

const icons = {
  education: GraduationCap,
  government: ShieldCheck,
  healthcare: HeartPulse,
};

const ClientIndustries = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !gridRef.current) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)")
        .matches
    ) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".industry-card");

      gsap.from(".industry-heading", {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      if (!cards.length) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
          once: true,
        },
      });

      // Bottom to top mask reveal
      tl.fromTo(
        cards,
        {
          clipPath: "inset(100% 0% 0% 0%)",
        },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.2,
          stagger: 0.18,
          ease: "power3.out",
        }
      );

      // Card content reveal
      tl.from(
        ".industry-card-content",
        {
          opacity: 0,
          y: 20,
          duration: 0.8,
          stagger: 0.18,
          ease: "power2.out",
        },
        0.35
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 md:px-10 lg:px-14">

        {/* Heading */}
        <div className="industry-heading mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-9 bg-[#38834B]" />

              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#38834B]">
                Industries We Serve
              </span>
            </div>

            <h2 className="font-heading text-[34px] font-bold leading-[1.1] tracking-[-0.025em] text-[#243B60] md:text-[44px] lg:text-[52px]">
              Diverse Industries.
              <br />

              <span className="text-[#38834B]">
                Shared Excellence.
              </span>
            </h2>
          </div>

          <p className="max-w-[380px] text-[15px] leading-relaxed text-gray-600">
            Customized apparel solutions designed to
            meet the unique needs of every industry.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-4 md:grid-cols-6"
        >

          {/* First Row - Large Image Cards */}
          {industries.slice(0, 2).map((item) => (
            <article
              key={item.id}
              className="industry-card group relative h-[300px] overflow-hidden rounded-[18px] bg-[#243B60] md:col-span-3 lg:h-[340px]"
            >
              {/* Background Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Number */}
              <div className="absolute left-6 top-6 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-sm">
                {item.id}
              </div>

              {/* Arrow */}
              <div className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-500 group-hover:rotate-12 group-hover:border-[#38834B] group-hover:bg-[#38834B]">
                <ArrowUpRight size={20} />
              </div>

              {/* Content */}
              <div className="industry-card-content absolute bottom-0 left-0 right-0 p-6 md:p-8">

                <h3 className="mb-3 font-subheading text-2xl font-semibold leading-tight tracking-[-0.015em] text-white lg:text-[28px]">
                  {item.title}
                </h3>

                <p className="max-w-[440px] text-sm leading-relaxed text-white/85">
                  {item.description}
                </p>

              </div>
            </article>
          ))}

          {/* Second Row - Compact Cards */}
          {industries.slice(2).map((item) => {
            const Icon = icons[item.icon];

            return (
              <article
                key={item.id}
                style={{
                  backgroundColor: item.background,
                }}
                className="industry-card group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[18px] p-6 md:col-span-2 lg:p-8"
              >

                {/* Icon */}
                <div className="flex items-start justify-between">

                  <div
                    style={{ color: item.color }}
                    className="transition-transform duration-500 group-hover:-translate-y-1"
                  >
                    {Icon && (
                      <Icon
                        size={42}
                        strokeWidth={1.5}
                      />
                    )}
                  </div>

                  <span className="text-xs font-medium text-[#243B60]/40">
                    {item.id}
                  </span>

                </div>

                {/* Content */}
                <div className="industry-card-content mt-8">

                  <h3 className="mb-3 font-subheading text-[20px] font-semibold leading-tight tracking-[-0.01em] text-[#243B60] lg:text-[22px]">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>

                </div>
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default ClientIndustries;