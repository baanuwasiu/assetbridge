import { useState, useRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SwipeAction {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  className?: string;
}

interface SwipeableCardProps {
  children: ReactNode;
  leftActions?: SwipeAction[];
  rightActions?: SwipeAction[];
  className?: string;
}

const SWIPE_THRESHOLD = 60;
const ACTION_WIDTH = 70;

export function SwipeableCard({
  children,
  leftActions = [],
  rightActions = [],
  className
}: SwipeableCardProps) {
  const [translateX, setTranslateX] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const startX = useRef(0);
  const currentX = useRef(0);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const maxLeftSwipe = leftActions.length * ACTION_WIDTH;
  const maxRightSwipe = rightActions.length * ACTION_WIDTH;

  const handleTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    startX.current = e.touches[0].clientX;
    currentX.current = translateX;
    setIsAnimating(false);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging.current) return;
    
    const diff = e.touches[0].clientX - startX.current;
    let newTranslate = currentX.current + diff;
    
    // Apply resistance at boundaries
    if (newTranslate > 0) {
      newTranslate = Math.min(newTranslate, maxLeftSwipe * 1.2);
      newTranslate = newTranslate * 0.5; // Resistance
    } else {
      newTranslate = Math.max(newTranslate, -maxRightSwipe * 1.2);
      newTranslate = newTranslate * 0.5; // Resistance for right swipe
      if (newTranslate < -maxRightSwipe) {
        newTranslate = -maxRightSwipe - ((-newTranslate - maxRightSwipe) * 0.3);
      }
    }

    // Adjust for actual values without double resistance
    if (currentX.current + diff > 0 && leftActions.length > 0) {
      newTranslate = Math.min(currentX.current + diff, maxLeftSwipe + 20);
    } else if (currentX.current + diff < 0 && rightActions.length > 0) {
      newTranslate = Math.max(currentX.current + diff, -(maxRightSwipe + 20));
    } else {
      newTranslate = 0;
    }
    
    setTranslateX(newTranslate);
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    setIsAnimating(true);
    
    if (translateX > SWIPE_THRESHOLD && leftActions.length > 0) {
      setTranslateX(maxLeftSwipe);
    } else if (translateX < -SWIPE_THRESHOLD && rightActions.length > 0) {
      setTranslateX(-maxRightSwipe);
    } else {
      setTranslateX(0);
    }
  };

  const handleActionClick = (action: SwipeAction) => {
    setIsAnimating(true);
    setTranslateX(0);
    setTimeout(() => action.onClick(), 200);
  };

  const resetSwipe = () => {
    setIsAnimating(true);
    setTranslateX(0);
  };

  return (
    <div 
      ref={containerRef}
      className={cn("relative overflow-hidden rounded-xl", className)}
    >
      {/* Left actions (revealed on right swipe) */}
      {leftActions.length > 0 && (
        <div 
          className="absolute left-0 top-0 bottom-0 flex items-stretch"
          style={{ width: maxLeftSwipe }}
        >
          {leftActions.map((action, index) => (
            <button
              key={index}
              onClick={() => handleActionClick(action)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-4 text-white transition-opacity",
                action.className || "bg-primary"
              )}
              style={{ width: ACTION_WIDTH }}
            >
              {action.icon}
              <span className="text-[10px] font-medium">{action.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Right actions (revealed on left swipe) */}
      {rightActions.length > 0 && (
        <div 
          className="absolute right-0 top-0 bottom-0 flex items-stretch"
          style={{ width: maxRightSwipe }}
        >
          {rightActions.map((action, index) => (
            <button
              key={index}
              onClick={() => handleActionClick(action)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-4 text-white transition-opacity",
                action.className || "bg-destructive"
              )}
              style={{ width: ACTION_WIDTH }}
            >
              {action.icon}
              <span className="text-[10px] font-medium">{action.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Main content */}
      <div
        className={cn(
          "relative bg-card",
          isAnimating && "transition-transform duration-200 ease-out"
        )}
        style={{ transform: `translateX(${translateX}px)` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={() => {
          if (translateX !== 0) {
            resetSwipe();
          }
        }}
      >
        {children}
      </div>
    </div>
  );
}
