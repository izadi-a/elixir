"use client";
import { Reviews } from "@/app/api/data";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";
import { useState } from "react";

const Members = () => {
  const settings = {
    autoplay: true,
    dots: true,
    arrows: false,
    infinite: true,
    speed: 100,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const [avatar, setAvatar] = useState("");
  const [submenuOpen, setSubmenuOpen] = useState(false);

  const handleMouseEnter = (i: string) => {
    setSubmenuOpen(true);
    setAvatar(i);
  };

  const handleMouseLeave = () => {
    setSubmenuOpen(false);
  };

  return (
    <section className="relative lg:py-28 py-16 bg-grey dark:bg-darkmode border">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
        <h2
          className="text-3xl font-medium mb-3 text-center"
          data-aos="fade-left"
        >
          Check what our donators are saying
        </h2>
        <p className="text-base text-center text-muted dark:text-white/60 lg:max-w-60% mx-auto">
          Discover heartfelt stories from our supporters who are helping us make
          a difference. See how their contributions are changing lives and
          inspiring hope!
        </p>
        <div className="mt-20">
          <Slider {...settings}>
            {Reviews.map((item, index) => (
              <div
                key={index}
                className="px-3"
                data-aos="fade-up"
                data-aos-delay={`${index * 180}`}
              >
                <div className="bg-white dark:bg-dark pt-12 pb-6 pr-5 pl-5 rounded-md relative">
                  <div className="absolute bg-linear-to-r from-primary to-secondary pr-6 pl-24 top-8 left-0 flex">
                    <div className="relative">
                      <Image
                        src={item.clientImg}
                        alt={item.clientName}
                        width={100}
                        height={100}
                        className="rounded-full absolute -top-9 -left-22"
                      />
                      <p
                        onMouseMove={() => handleMouseEnter(item.clientImg)}
                        onMouseLeave={handleMouseLeave}
                        className="text-white text-lg px-6 hover:scale-110 duration-300 hover:font-semibold cursor-pointer py-2"
                      >
                        {item.clientName}
                      </p>
                    </div>
                  </div>
                  <h5 className="text-base pt-10 mt-7 relative before:content-[''] before:absolute before:w-28 before:h-px before:top-0 before:left-0">
                    {item.post}
                  </h5>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
      {submenuOpen && (
        <div
          className={`absolute flex border top-20 right-1/4 w-2/4 h-40 z-10 mt-0.5 bg-white dark:bg-dark shadow-lg dark:shadow-darkmd rounded-lg`}
          data-aos="fade-up"
          data-aos-duration="300"
          //   onClick={handleMouseLeave}
        >
          <div className="m-2 p-4">
            You can relay on our amazing features list and also our customer
            services will be great experience. You can relay on our amazing
            features.
          </div>
          <Image
            src={avatar}
            alt={avatar}
            width={150}
            height={100}
            className="m-2 rounded-lg border-1 scale-130"
          />
          <div className="w-[40px] flex justify-center m-6">
            <button onMouseLeave={handleMouseLeave} className="cursor-pointer">
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Members;
