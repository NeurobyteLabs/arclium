import React, { useEffect, useRef } from "react";

interface CompanyCarouselProps {
  companies: string[];
  className?: string;
}

const CompanyCarousel = ({ companies, className = "" }: CompanyCarouselProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();

  const companyAssets: { [key: string]: string } = {
    "Amazon KDP": "/src/assets/kdp.png",
    Goodreads: "/src/assets/goodreads.png",
    BookBub: "/src/assets/bookbub.png",
    Reedsy: "Reedsy", // Keep as text
    Draft2Digital: "/src/assets/d2d.png",
    IngramSpark: "/src/assets/ingramspark.png",
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let position = 0;
    const speed = 0.2; // pixels per frame

    // Get the width of one company item (approximate)
    const itemWidth = 200; // Approximate width per company including gap

    const animate = () => {
      position += speed;

      // Use modulo to create infinite loop without reset
      // This creates a continuous cycle that never resets
      const normalizedPosition = position % (itemWidth * companies.length);

      container.style.transform = `translateX(-${normalizedPosition}px)`;
      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [companies.length]);

  return (
    <div className={`scroll-container ${className}`}>
      <div ref={containerRef} className="flex items-center gap-16" style={{ width: "max-content" }}>
        {[...companies, ...companies, ...companies].map((company, index) => (
          <div
            key={`${company}-${index}`}
            className="flex min-w-fit items-center justify-center whitespace-nowrap"
          >
            {companyAssets[company] && companyAssets[company] !== company ? (
              <img
                src={companyAssets[company]}
                alt={company}
                className="company-logo h-8 w-auto object-contain"
              />
            ) : (
              <span className="company-logo text-lg font-light tracking-wide text-foreground/70">
                {company}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompanyCarousel;
