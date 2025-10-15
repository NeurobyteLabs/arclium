import { useState, useEffect, useRef } from "react";
import { X, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface TourStep {
  target: string; // CSS selector for the element to highlight
  title: string;
  description: string;
  position?: "top" | "bottom" | "left" | "right";
  offset?: { x: number; y: number };
  tab?: string; // Optional tab value to switch to before showing this step
}

interface GuidedTourProps {
  steps: TourStep[];
  tourId: string; // Unique ID for this tour (used for localStorage)
  onComplete?: () => void;
  onSkip?: () => void;
  autoStart?: boolean;
  onTabChange?: (tab: string) => void; // Callback for tab switching
}

export default function GuidedTour({
  steps,
  tourId,
  onComplete,
  onSkip,
  autoStart = true,
  onTabChange,
}: GuidedTourProps) {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check if tour has been completed before
    const completed = localStorage.getItem(`tour-${tourId}-completed`);
    if (!completed && autoStart) {
      // Small delay to ensure DOM is ready
      setTimeout(() => setIsActive(true), 500);
    }
  }, [tourId, autoStart]);

  useEffect(() => {
    if (!isActive) return;

    const step = steps[currentStep];
    
    // Handle tab switching if needed
    if (step.tab && onTabChange) {
      onTabChange(step.tab);
      // Wait for tab content to render before positioning tooltip
      setTimeout(() => {
        updatePosition();
      }, 100);
    }

    const updatePosition = () => {
      const targetElement = document.querySelector(step.target);
      
      if (!targetElement || !tooltipRef.current) return;

      const targetRect = targetElement.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      const position = step.position || "right";
      const offset = step.offset || { x: 0, y: 0 };

      let top = 0;
      let left = 0;

      switch (position) {
        case "right":
          top = targetRect.top + targetRect.height / 2 - tooltipRect.height / 2;
          left = targetRect.right + 20;
          break;
        case "left":
          top = targetRect.top + targetRect.height / 2 - tooltipRect.height / 2;
          left = targetRect.left - tooltipRect.width - 20;
          break;
        case "top":
          top = targetRect.top - tooltipRect.height - 20;
          left = targetRect.left + targetRect.width / 2 - tooltipRect.width / 2;
          break;
        case "bottom":
          top = targetRect.bottom + 20;
          left = targetRect.left + targetRect.width / 2 - tooltipRect.width / 2;
          break;
      }

      // Apply offset
      top += offset.y;
      left += offset.x;

      // Keep tooltip within viewport
      const padding = 10;
      if (left < padding) left = padding;
      if (left + tooltipRect.width > window.innerWidth - padding) {
        left = window.innerWidth - tooltipRect.width - padding;
      }
      if (top < padding) top = padding;
      if (top + tooltipRect.height > window.innerHeight - padding) {
        top = window.innerHeight - tooltipRect.height - padding;
      }

      setTooltipPosition({ top, left });

      // Highlight target element
      targetElement.classList.add("tour-highlight");
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition);
      
      // Remove highlight from all elements
      document.querySelectorAll(".tour-highlight").forEach((el) => {
        el.classList.remove("tour-highlight");
      });
    };
  }, [isActive, currentStep, steps]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      // Remove highlight from current element
      const currentTarget = document.querySelector(steps[currentStep].target);
      currentTarget?.classList.remove("tour-highlight");
      
      setCurrentStep(currentStep + 1);
    } else {
      completeTour();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      // Remove highlight from current element
      const currentTarget = document.querySelector(steps[currentStep].target);
      currentTarget?.classList.remove("tour-highlight");
      
      setCurrentStep(currentStep - 1);
    }
  };

  const completeTour = () => {
    localStorage.setItem(`tour-${tourId}-completed`, "true");
    setIsActive(false);
    onComplete?.();
    
    // Remove highlight from all elements
    document.querySelectorAll(".tour-highlight").forEach((el) => {
      el.classList.remove("tour-highlight");
    });
  };

  const handleSkip = () => {
    localStorage.setItem(`tour-${tourId}-completed`, "true");
    setIsActive(false);
    onSkip?.();
    
    // Remove highlight from all elements
    document.querySelectorAll(".tour-highlight").forEach((el) => {
      el.classList.remove("tour-highlight");
    });
  };

  if (!isActive || steps.length === 0) return null;

  const step = steps[currentStep];

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 z-[100] animate-in fade-in duration-300" />

      {/* Floating Tooltip */}
      <div
        ref={tooltipRef}
        className="fixed z-[101] animate-in fade-in zoom-in-95 duration-300"
        style={{
          top: `${tooltipPosition.top}px`,
          left: `${tooltipPosition.left}px`,
        }}
      >
        <div className="bg-white rounded-xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.4)] p-6 max-w-sm border border-gray-100">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full">
                  Step {currentStep + 1} of {steps.length}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
            </div>
            <button
              onClick={handleSkip}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close tour"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content */}
          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            {step.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-1">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    index === currentStep
                      ? "w-8 bg-primary"
                      : "w-1.5 bg-gray-200"
                  )}
                />
              ))}
            </div>

            <div className="flex gap-2">
              {currentStep > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrevious}
                  className="text-gray-700"
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Back
                </Button>
              )}
              <Button
                size="sm"
                onClick={handleNext}
                className="bg-primary hover:bg-primary/90"
              >
                {currentStep === steps.length - 1 ? "Finish" : "Next"}
                {currentStep < steps.length - 1 && (
                  <ChevronRight className="h-4 w-4 ml-1" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* CSS for highlighting elements */}
      <style>{`
        .tour-highlight {
          position: relative;
          z-index: 100;
          box-shadow: 0 0 0 4px hsl(var(--primary) / 0.3),
                      0 0 0 9999px rgba(0, 0, 0, 0.5);
          border-radius: 8px;
          animation: pulse-highlight 2s ease-in-out infinite;
        }

        @keyframes pulse-highlight {
          0%, 100% {
            box-shadow: 0 0 0 4px hsl(var(--primary) / 0.3),
                        0 0 0 9999px rgba(0, 0, 0, 0.5);
          }
          50% {
            box-shadow: 0 0 0 8px hsl(var(--primary) / 0.5),
                        0 0 0 9999px rgba(0, 0, 0, 0.5);
          }
        }
      `}</style>
    </>
  );
}

