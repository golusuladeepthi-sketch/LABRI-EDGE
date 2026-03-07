 "use client";

// Swiper carousel imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import Image from "next/image";
import styles from "./Banner.module.css";
import Image1 from "./public/Banner.jpg";
import Image2 from "./public/banner2.jpg";
import Image3 from "./public/banner3.jpg";

export default function Banner() {
  const slides = [
    {
      title: "Innovative Software Solutions for  Businesses",
      desc: "Transform your business with cutting-edge technology.",
      image: Image1,
    },
    {
      title: "Secure & Scalable Digital Platforms",
      desc: "Build powerful platforms with high security and scalability.",
      image: Image2,
    },
    {
      title: "Empowering Businesses with Technology",
      desc: "We create smart digital solutions for business success.",
      image: Image3,
    },
  ];

  return (
    <section className={styles.bannerContainer}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        className={styles.swiper}
        breakpoints={{
          // breakpoints match the CSS media queries
          320: { slidesPerView: 1, spaceBetween: 5 },
          425: { slidesPerView: 1, spaceBetween: 8 },
          768: { slidesPerView: 1, spaceBetween: 10 },
          1024: { slidesPerView: 1, spaceBetween: 20 },
        }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className={styles.bannerSlide}>
              {/* TEXT */}
              <div className={styles.bannerContent}>
                <span className={styles.badge}>Trusted by 500+ Companies</span>
                <h1 className={styles.title}>{slide.title}</h1>
                <p className={styles.description}>{slide.desc}</p>
                <div className={styles.bannerBtns}>
                  <button className={styles.btnPrimary}>Get Started</button>
                  <button className={styles.btnSecondary}>Explore Solutions</button>
                </div>
              </div>

              {/* IMAGE */}
              <div className={styles.bannerImage}>
                <Image
                  src={slide.image}
                  alt="banner"
                  fill
                  className={styles.bannerImg}
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}