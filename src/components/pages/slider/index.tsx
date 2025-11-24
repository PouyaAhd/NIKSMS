import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/swiper-bundle.css";
import styles from "./index.module.css";

const desktopImages = [
  "src/assets/images/slider.svg",
  "src/assets/images/slider.svg",
  "src/assets/images/slider.svg",
  "src/assets/images/slider.svg",
  "src/assets/images/slider.svg",
];

const mobileImages = [
  "src/assets/images/sliderRes.svg",
  "src/assets/images/sliderRes.svg",
  "src/assets/images/sliderRes.svg",
  "src/assets/images/sliderRes.svg",
  "src/assets/images/sliderRes.svg",
];

function Slider() {
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<SwiperType | undefined>(undefined);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={styles.sliderContainer}>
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
          اسلایدر
        </h2>
        <h2 className={styles.headerTitle2}>Slider</h2>
      </div>

      <div className={styles.sliderWrapper}>
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={0}
          slidesPerView="auto"
          centeredSlides={true}
          //   navigation={{
          //     prevEl: prevButtonRef.current || undefined,
          //     nextEl: nextButtonRef.current || undefined,
          //   }}
          onSwiper={(swiper: SwiperType) => {
            swiperRef.current = swiper;
            setActiveIndex(swiper.activeIndex);
            setTimeout(() => {
              if (prevButtonRef.current && nextButtonRef.current) {
                swiper.navigation.prevEl = prevButtonRef.current;
                swiper.navigation.nextEl = nextButtonRef.current;
                swiper.navigation.init();
                swiper.navigation.update();
              }
            }, 0);
          }}
          onSlideChange={(swiper: SwiperType) => {
            setActiveIndex(swiper.activeIndex);
          }}
          className={styles.swiper}
        >
          {desktopImages.map((image, index) => (
            <SwiperSlide key={index} className={styles.slide}>
              <img 
                src={image} 
                alt={`Slide ${index + 1}`} 
                className={styles.desktopImage}
              />
              <img 
                src={mobileImages[index]} 
                alt={`Slide ${index + 1}`} 
                className={styles.mobileImage}
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className={styles.controls}>
          <button
            ref={prevButtonRef}
            className={`${styles.navButton} ${styles.prevButton}`}
            aria-label="Previous slide"
            onClick={() => {
              if (swiperRef.current) {
                swiperRef.current.slidePrev();
              }
            }}
          >
            <svg
              width="8"
              height="14"
              viewBox="0 0 8 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.183297 12.6832C0.125228 12.7412 0.0791659 12.8102 0.0477395 12.886C0.0163126 12.9619 0.000136852 13.0432 0.000136852 13.1253C0.000136852 13.2075 0.0163126 13.2888 0.0477395 13.3647C0.0791659 13.4405 0.125228 13.5095 0.183297 13.5675C0.241366 13.6256 0.310304 13.6717 0.386175 13.7031C0.462045 13.7345 0.543363 13.7507 0.625485 13.7507C0.707607 13.7507 0.788924 13.7345 0.864795 13.7031C0.940666 13.6717 1.0096 13.6256 1.06767 13.5675L7.31767 7.31754C7.37578 7.25949 7.42188 7.19056 7.45333 7.11469C7.48479 7.03881 7.50098 6.95748 7.50098 6.87535C7.50098 6.79321 7.48479 6.71188 7.45333 6.63601C7.42188 6.56014 7.37578 6.49121 7.31767 6.43316L1.06767 0.18316C0.950397 0.0658846 0.791337 -3.26935e-09 0.625485 0C0.459632 3.26935e-09 0.300572 0.0658846 0.183297 0.18316C0.0660214 0.300435 0.000136852 0.459495 0.000136852 0.625347C0.000136852 0.7912 0.0660214 0.95026 0.183297 1.06753L5.99189 6.87535L0.183297 12.6832Z"
                fill="#093F20"
              />
            </svg>
          </button>
          <div className={styles.pagination}>
            {desktopImages.map((_, index) => (
              <button
                key={index}
                className={`${styles.bullet} ${
                  index === activeIndex ? styles.active : ""
                }`}
                onClick={() => {
                  if (swiperRef.current) {
                    swiperRef.current.slideTo(index);
                  }
                }}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <button
            ref={nextButtonRef}
            className={`${styles.navButton} ${styles.nextButton}`}
            aria-label="Next slide"
            onClick={() => {
              if (swiperRef.current) {
                swiperRef.current.slideNext();
              }
            }}
          >
            <svg
              width="8"
              height="14"
              viewBox="0 0 8 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.31768 12.6832C7.37575 12.7412 7.42181 12.8102 7.45324 12.886C7.48466 12.9619 7.50084 13.0432 7.50084 13.1253C7.50084 13.2075 7.48466 13.2888 7.45324 13.3647C7.42181 13.4405 7.37575 13.5095 7.31768 13.5675C7.25961 13.6256 7.19067 13.6717 7.1148 13.7031C7.03893 13.7345 6.95761 13.7507 6.87549 13.7507C6.79337 13.7507 6.71205 13.7345 6.63618 13.7031C6.56031 13.6717 6.49137 13.6256 6.4333 13.5675L0.183304 7.31754C0.125194 7.25949 0.0790947 7.19056 0.047642 7.11469C0.0161893 7.03881 0 6.95748 0 6.87535C0 6.79321 0.0161893 6.71188 0.047642 6.63601C0.0790947 6.56014 0.125194 6.49121 0.183304 6.43316L6.4333 0.18316C6.55058 0.0658846 6.70964 -3.26935e-09 6.87549 0C7.04134 3.26935e-09 7.2004 0.0658846 7.31768 0.18316C7.43496 0.300435 7.50084 0.459495 7.50084 0.625347C7.50084 0.7912 7.43496 0.95026 7.31768 1.06753L1.50909 6.87535L7.31768 12.6832Z"
                fill="#093F20"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Slider;
