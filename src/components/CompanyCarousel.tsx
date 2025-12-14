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
    const speed = 40; // pixels per second
    let contentWidth = 0;

    const measureWidth = () => {
      // We render the list 3 times, so one full loop is one-third of total width
      const totalWidth = container.scrollWidth;
      contentWidth = totalWidth > 0 ? totalWidth / 3 : 0;
      position = 0;
      container.style.transform = "translateX(0)";
    };

    measureWidth();

    const handleResize = () => {
      measureWidth();
    };

    window.addEventListener("resize", handleResize);

    let lastTime = performance.now();

    const step = (time: number) => {
      if (!contentWidth) {
        animationRef.current = requestAnimationFrame(step);
        return;
      }

      const delta = time - lastTime;
      lastTime = time;

      // Convert speed from px/second to px per frame based on time delta
      position += (speed * delta) / 1000;

      if (position >= contentWidth) {
        position = 0;
      }

      container.style.transform = `translateX(-${position}px)`;
      animationRef.current = requestAnimationFrame(step);
    };

    animationRef.current = requestAnimationFrame(step);

    return () => {
      window.removeEventListener("resize", handleResize);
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
                onError={(e) => {
                  console.error("Carousel logo failed to load", {
                    company,
                    src: e.currentTarget.src,
                  });
                  e.currentTarget.style.display = "none";
                }}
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
