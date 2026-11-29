import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard, Navigation, Pagination } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import Button from "../Button/Button";
import "swiper/css";
import "swiper/css/pagination";

const NAV_BUTTON_SX = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 10,
  width: 32,
  height: 32,
  "@media (max-width: 767px)": {
    width: 44,
    height: 44,
  },
  backgroundColor: "rgba(255, 255, 255, 0.85)",
  color: "#0f172a",
  boxShadow: 1,
  "&:hover": { backgroundColor: "#ffffff" },
};

const CarouselImg = ({ images = [] }) => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) return null;

  const isMulti = images.length > 1;
  const isBeginning = activeIndex === 0;
  const isEnd = activeIndex >= images.length - 1;

  const handlePrev = (e) => {
    e.stopPropagation();
    swiperRef.current?.slidePrev();
  };

  const handleNext = (e) => {
    e.stopPropagation();
    swiperRef.current?.slideNext();
  };

  return (
    <div className="relative w-full bg-black select-none">
      <Swiper
        modules={[Navigation, Pagination, Keyboard]}
        slidesPerView={1}
        keyboard={{ enabled: true }}
        pagination={isMulti ? { clickable: true } : false}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.activeIndex);
        }}
        className="w-full"
      >
        {images.map((src, idx) => (
          <SwiperSlide key={`${src}-${idx}`}>
            <div className="aspect-square max-h-96 w-full flex items-center justify-center bg-black">
              <img
                src={src}
                alt={`Post media ${idx + 1} of ${images.length}`}
                width={600}
                height={600}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {isMulti && (
        <>
          <span className="pointer-events-none absolute top-2 right-2 z-10 rounded-full bg-black/60 px-2.5 py-0.5 text-xs font-medium text-white">
            {activeIndex + 1} / {images.length}
          </span>

          {!isBeginning && (
            <Button
              variant="icon"
              size="sm"
              aria-label="Previous image"
              onClick={handlePrev}
              sx={{ ...NAV_BUTTON_SX, left: 8 }}
            >
              <FaChevronLeft />
            </Button>
          )}

          {!isEnd && (
            <Button
              variant="icon"
              size="sm"
              aria-label="Next image"
              onClick={handleNext}
              sx={{ ...NAV_BUTTON_SX, right: 8 }}
            >
              <FaChevronRight />
            </Button>
          )}
        </>
      )}
    </div>
  );
};

export default CarouselImg;
