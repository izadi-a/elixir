"use client";
import { CauseData } from "@/app/api/data";
import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useLocale, useTranslations } from "next-intl";

const Causes = () => {
  const common = useTranslations("COMMON");
  const t = useTranslations("PAGE-HOME");
  const locale = useLocale();

  const settings = {
    autoplay: false,
    dots: true,
    arrows: false,
    infinite: true,
    speed: 100,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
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
            {CauseData.map((item, index) => (
              <div key={index} className="px-4">
                <div
                  className="bg-white group dark:bg-dark rounded-4 overflow-hidden "
                  data-aos="fade-up"
                  data-aos-delay={`${index * 250}`}
                  dir={locale === "fa" ? "rtl" : "ltr"}
                >
                  <div className="overflow-hidden ">
                    <Image
                      src={item.image}
                      alt="image"
                      width={350}
                      height={250}
                      className="w-full h-auto group-hover:scale-110 duration-300"
                    />
                  </div>
                  <div className="px-8 pt-8 pb-6 shadow-cause-shadow dark:shadow-darkmd">
                    <h4 className="text-lg font-bold dark:text-white group-hover:text-primary mb-4">
                      <Link href={`/cause/${item.slug}`} key={index}>
                        {item.title}
                      </Link>
                    </h4>
                    <p className="text-muted dark:text-white/60 text-sm mb-1">
                      {item.raised}
                    </p>
                    <p className="text-muted dark:text-white/60 text-base pb-8 border-b-2 border-border relative after:content-[''] after:absolute after:w-70% after:h-0.5 after:-bottom-0.5 after:left-0 after:bg-linear-to-r after:from-primary after:to-secondary">
                      {item.goal}
                    </p>
                    <div className="flex gap-4 mt-4">
                      <div className="pr-4 dark:border-dark_border">
                        {/* <h4 className=" text-muted dark:text-white/60 text-sm mb-1">
                          Raised
                        </h4> */}
                        {/* <h5 className="text-2xl ">{item.raised}</h5> */}
                        <button className="bg-linear-to-r from-primary to-secondary px-4 border text-sm font-semibold text-white border-transparent py-4 rounded-md hover:from-transparent hover:to-transparent  hover:border-primary hover:text-primary cursor-pointer">
                          {common("share-btn")}
                        </button>
                      </div>
                      <div className="">
                        {/* <h4 className=" text-muted dark:text-white/60 text-sm mb-1">
                          Goal
                        </h4> */}
                        {/* <h5 className="text-2xl ">{item.goal}</h5> */}
                        <button className="text-white bg-linear-to-r text-sm from-error to-warning px-7 py-4 hover:from-white hover:to-white dark:hover:from-dark dark:hover:to-dark border font-semibold border-transparent hover:border-error hover:text-error rounded-md cursor-pointer">
                          {common("donate-btn")}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Causes;
