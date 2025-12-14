import React, { useEffect, useRef } from "react";
import kdpLogo from "@/assets/kdp.png";
import goodreadsLogo from "@/assets/goodreads.png";
import bookbubLogo from "@/assets/bookbub.png";
import d2dLogo from "@/assets/d2d.png";
import ingramsparkLogo from "@/assets/ingramspark.png";

interface CompanyCarouselProps {
  companies: string[];
  className?: string;
}

const CompanyCarousel = ({ companies, className = "" }: CompanyCarouselProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>();

  const companyAssets: { [key: string]: string } = {
    "Amazon KDP": kdpLogo,
    Goodreads: goodreadsLogo,
    BookBub: bookbubLogo,
    Reedsy: "Reedsy",
    Draft2Digital: d2dLogo,
    IngramSpark: ingramsparkLogo,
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
