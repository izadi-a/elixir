"use client";
import { StandData } from "@/app/api/data";
import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useLocale, useTranslations } from "next-intl";
import { FC, useContext } from "react";
import BasketFormContext from "@/app/context/basketContext";

interface StandProps {
  title?: string;
  index: number;
  filled: number;
  total: number;
  image?: any;
  desc?: string;
  slug?: string;
}

const Stand: FC<StandProps> = ({
  title,
  index,
  filled,
  total,
  image,
  slug,
  desc,
}) => {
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
      <div key={index} className="px-4">
        <div
          className="bg-white group dark:bg-dark rounded-4 overflow-hidden "
          data-aos="fade-up"
          data-aos-delay={`${index * 250}`}
          dir={locale === "fa" ? "rtl" : "ltr"}
        >
          <div className="overflow-hidden ">
            <Image
              src={image}
              alt="image"
              width={250}
              height={250}
              className="w-full h-auto group-hover:scale-110 duration-300"
            />
          </div>
          <div className="px-8 pt-8 pb-6 shadow-cause-shadow dark:shadow-darkmd">
            <h4 className="text-lg font-bold dark:text-white group-hover:text-primary mb-4">
              <Link href={`/cause/${slug}`} key={index}>
                {title}
              </Link>
            </h4>
            <p className="text-muted">{slug}</p>
            <p className="text-muted">{desc}</p>
            <div className="w-full bg-light_grey dark:bg-midnight_text rounded-full h-1 overflow-hidden">
              <div
                className={`w-40% bg-linear-to-r from-primary to-secondary relative z-1 rounded-full h-full`}
              />
            </div>
            {/* {(filled * 100) / total}-{filled}-{total} */}
            {/* {basketFormContext?.total} */}
            {/* <button
              onClick={() => basketFormContext?.incrementTotal(1)}
              className="border cursor-pointer"
            >
              Plus
            </button> */}
            <div className="flex gap-4 mt-4">
              <div className="pr-4 dark:border-dark_border">
                {/* <h4 className=" text-muted dark:text-white/60 text-sm mb-1">
                          Raised
                        </h4> */}
                {/* <h5 className="text-2xl ">{item.raised}</h5> */}
                <button
                  onClick={() => basketFormContext?.decrementTotal(1)}
                  disabled={basketFormContext?.total === 0}
                  className={`${
                    basketFormContext?.total === 0
                      ? "cursor-not-allowed bg-gray-200"
                      : "hover:to-transparent bg-linear-to-r from-primary to-secondary hover:border-primary hover:text-primary cursor-pointer"
                  }  px-2 border text-sm font-semibold text-white border-transparent py-2 rounded-md hover:from-transparent `}
                >
                  {common("share-btn")}
                </button>
              </div>
              <div className="">
                {/* <h4 className=" text-muted dark:text-white/60 text-sm mb-1">
                          Goal
                        </h4> */}
                {/* <h5 className="text-2xl ">{item.goal}</h5> */}
                <button
                  onClick={() => basketFormContext?.incrementTotal(1)}
                  disabled={basketFormContext?.total === total}
                  className={`${
                    basketFormContext?.total === total
                      ? "cursor-not-allowed bg-gray-200"
                      : "bg-linear-to-r from-error to-warning hover:border-error hover:text-error cursor-pointer"
                  } text-sm text-white  px-5 py-2 hover:from-white hover:to-white dark:hover:from-dark dark:hover:to-dark border font-semibold border-transparent rounded-md`}
                >
                  Add to Card
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stand;
