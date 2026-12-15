import CareerIntroduction from "./CareerIntroduction";
import CareerForm from "./CareerForm";

const CareerApplication = () => {
  return (
    <section
      aria-label="Career Opportunities and Application Form"
      className="w-full overflow-x-clip bg-white py-10 sm:py-12 lg:py-[52px]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-[48fr_52fr] lg:gap-[60px]">
          {/* Left Column: Hiring Introduction, Animated Tailor SVG & Direct CV Email */}
          <CareerIntroduction />

          {/* Right Column: Career Application Form */}
          <CareerForm />
        </div>
      </div>
    </section>
  );
};

export default CareerApplication;
