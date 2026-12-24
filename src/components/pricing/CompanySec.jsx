import BrandsSection from "../home/BrandsSection";

const CompanySec = () => {
  return (
    <section className="bg-surface-tint pt-[64px] md:pb-[104px] md:pt-[120px]">
      <div className="container mx-auto px-4">
        <h2 className="text-center font-dmsans text-[36px] font-extrabold text-ink md:text-[48px]">
          At home with tools you know
        </h2>
      </div>
      <div className="mt-8">
        <BrandsSection />
      </div>
    </section>
  );
};

export default CompanySec;
