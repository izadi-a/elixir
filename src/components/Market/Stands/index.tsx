"use client";
import { StandData } from "@/app/api/data";
import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useLocale, useTranslations } from "next-intl";
import { useContext } from "react";
import BasketFormContext from "@/app/context/basketContext";
import Stand from "@/components/Stand";

const Stands = () => {
  const common = useTranslations("COMMON");
  const t = useTranslations("PAGE-HOME");
  const locale = useLocale();
  const basketFormContext = useContext(BasketFormContext);

  const settings = {
    autoplay: false,
    dots: true,
    arrows: false,
    infinite: false,
    speed: 100,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          autoplay: true,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
  return (
    <section className="lg:py-28 py-16 bg-grey dark:bg-darkmode">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
        <h2
          className="text-center text-3xl font-medium mb-3"
          data-aos="fade-left"
        >
          {t("causes.header")}
        </h2>
        {/* <p className="text-base text-muted dark:text-white/60 text-center">
          Support essential causes like healthcare, education, hunger relief,
          and empowering <br className="lg:block hidden" /> vulnerable
          communities. Together, we can create lasting change!
        </p> */}
        <div className="mt-10">
          <Slider {...settings}>
            {StandData.map((item, index) => (
              <Stand
                key={index}
                index={index}
                title={item.title}
                total={item.total}
                filled={item.filled}
                image={item.image}
                slug={item.raised}
                desc={item.goal}
              />
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Stands;
