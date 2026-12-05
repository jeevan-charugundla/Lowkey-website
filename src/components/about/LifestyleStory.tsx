"use client";

export function LifestyleStory() {
  return (
    <section
      aria-label="Little moments of care"
      className="relative w-full overflow-hidden bg-[#EADCD7]"
    >
      <div className="mx-auto grid max-w-[1440px] lg:min-h-[380px] lg:grid-cols-12">
        <div className="relative z-10 flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-6 lg:pl-16 lg:pr-8">
          <h2 className="font-instrument text-[34px] font-normal leading-[1.12] text-[#351018] sm:text-[44px] lg:text-[50px]">
            Make room for
            <br />
            little moments of care.
          </h2>
          <p className="mt-4 max-w-[420px] font-manrope text-[14.5px] leading-[1.7] text-[#351018]/85 sm:text-[15.5px]">
            Because feeling good isn&apos;t about doing more — it&apos;s about
            taking a little time for yourself.
          </p>
        </div>

        <div className="relative min-h-[260px] w-full sm:min-h-[320px] lg:col-span-6 lg:min-h-[380px]">
          <img
            src="/images/lowkey-after-concept.jpg"
            alt="Calm everyday skincare self-care moment"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#EADCD7] to-transparent lg:hidden"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-[#EADCD7] via-[#EADCD7]/50 to-transparent lg:block"
          />
        </div>
      </div>
    </section>
  );
}
