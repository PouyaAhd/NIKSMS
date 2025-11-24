import { useState, useRef, useEffect } from "react";
import styles from "./index.module.css";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
}

// Convert number to Persian numerals
const toPersianNumeral = (num: number): string => {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return num
    .toString()
    .split("")
    .map((digit) => persianDigits[parseInt(digit)])
    .join("");
};

function RangeSlider() {
  const [value, setValue] = useState(10);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const min = 10;
  const max = 100;
  const step = 10;

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    updateValue(e);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && sliderRef.current) {
      e.preventDefault();
      updateValue(e);
    }
  };

  const handleMouseUp = (e?: MouseEvent) => {
    if (e) {
      e.preventDefault();
    }
    setIsDragging(false);
  };

  const updateValue = (e: MouseEvent | React.MouseEvent) => {
    if (!sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();
    
    if (isMobile) {
      // Vertical slider for 1mobile
      const y = e.clientY - rect.top;
      const height = rect.height;
      const percentage = Math.max(0, Math.min(1, 1 - (y / height))); // Reverse: bottom = 0%, top = 100%
      
      // Calculate value: bottom (0%) = min (10), top (100%) = max (100)
      const rawValue = min + (percentage * (max - min));
      const steppedValue = Math.round(rawValue / step) * step;
      const clampedValue = Math.max(min, Math.min(max, steppedValue));
      
      setValue(clampedValue);
    } else {
      // Horizontal slider for desktop
      const x = e.clientX - rect.left;
      const width = rect.width;
      const percentage = Math.max(0, Math.min(1, x / width));
      
      // Calculate value: left (0%) = min (10), right (100%) = max (100)
      const rawValue = min + (percentage * (max - min));
      const steppedValue = Math.round(rawValue / step) * step;
      const clampedValue = Math.max(min, Math.min(max, steppedValue));
      
      setValue(clampedValue);
    }
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging]);

  // Calculate position: left (0%) = min (10), right (100%) = max (100)
  const percentage = ((value - min) / (max - min)) * 100;

  const marks = [];
  for (let i = min; i <= max; i += step) {
    marks.push(i);
  }

  return (
    <div className={styles.rangeSliderContainer}>
      <div className={styles.headerBox}>
        <h2 className={styles.headerTitle}>
          <div
            style={{
              width: "8px",
              height: "8px",
              backgroundColor: "#DFFCA1",
              borderRadius: "50%",
            }}
          />{" "}
          رنج اسلایدر
        </h2>
        <h2 className={styles.headerTitle2}>Range Slider</h2>
      </div>

      <div className={styles.sliderBox}>
        <div className={styles.valueDisplay}>
          <div className={styles.valueText}>
            <span className={styles.valueLabel}>عدد</span>
            <div className={styles.valueNumberContainer}>
              <span className={styles.valueNumber}>{toPersianNumeral(value)}</span>
              <div className={styles.shadowCircle}></div>
            </div>
            <span className={styles.valueLabel}>انتخاب شده </span>
          </div>
          <div className={styles.infoIcon}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="8" cy="8" r="7" fill="#094020"/>
              <text x="8" y="12" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">؟</text>
            </svg>
          </div>
        </div>

        <div className={styles.sliderWrapper}>
          <div
            ref={sliderRef}
            className={styles.sliderTrack}
            onMouseDown={handleMouseDown}
          >
            <div
              className={styles.sliderFilled}
              style={isMobile ? {
                height: `${percentage}%`,
                width: '100%',
                bottom: 0,
                top: 'auto',
                left: 0
              } : {
                width: `${percentage}%`
              }}
            />
            <div
              className={styles.sliderHandle}
              style={isMobile ? {
                top: `${100 - percentage}%`,
                left: '50%',
                bottom: 'auto'
              } : {
                left: `${percentage}%`
              }}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsDragging(true);
                updateValue(e);
              }}
            />
          </div>

          <div className={styles.sliderMarks}>
            {marks.map((mark) => {
              // Left (0%) = min (10), right (100%) = max (100)
              // For vertical: bottom (0%) = min (10), top (100%) = max (100)
              const markPercentage = ((mark - min) / (max - min)) * 100;
              return (
                <div
                  key={mark}
                  className={styles.mark}
                  style={isMobile ? {
                    top: `${100 - markPercentage}%`,
                    left: 'auto',
                    transform: 'translateY(-50%)'
                  } : {
                    left: `${markPercentage}%`
                  }}
                >
                  <div className={styles.markTick} />
                  <span className={styles.markLabel}>{toPersianNumeral(mark)}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RangeSlider;
