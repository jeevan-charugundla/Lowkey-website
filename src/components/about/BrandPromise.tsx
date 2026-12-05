"use client";

export function BrandPromise() {
  return (
    <section
      aria-label="Brand Promise"
      className="w-full bg-[#570819] py-14 text-center text-[#F7EBDD] sm:py-16"
    >
      <div className="mx-auto flex max-w-[820px] flex-col items-center px-5 sm:px-8">
        <span
          aria-hidden="true"
          className="mb-5 h-px w-14 bg-[#C69A83]/50"
        />
        <p className="font-instrument text-[32px] font-normal leading-[1.18] text-[#F7EBDD] sm:text-[42px] lg:text-[48px]">
          &ldquo;Good care should feel simple.&rdquo;
        </p>
        <span
          aria-hidden="true"
          className="mt-5 h-px w-14 bg-[#C69A83]/50"
        />
      </div>
    </section>
  );
}
