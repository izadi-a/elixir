import { Donations } from "@/app/api/data";
import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { format } from "date-fns";
import { useTranslations } from "next-intl";

const DonationSection = () => {
  const common = useTranslations("COMMON");
  const t = useTranslations("PAGE-HOME");

  return (
    <section className="lg:py-28 py-16 bg-grey dark:bg-darkmode">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4 rounded-bl-lg px-2">
        {Donations.map((item, index) => (
          <div
            key={index}
            className="bg-white group dark:bg-dark rounded-bl-lg overflow-hidden"
            data-aos="fade-up"
            data-aos-delay={`${index * 250}`}
          >
            <div className="bg-white dark:bg-dark pt-12 pb-6 pr-2 pl-2 rounded-md relative border">
              <div className="absolute bg-linear-to-r from-primary to-secondary py-2 pr-6 pl-24 top-11 left-0 flex">
                <div className="relative">
                  {/* <Image
                    src={item.clientImg}
                    alt={item.clientName}
                    width={140}
                    height={140}
                    className="rounded-full absolute -top-10 -right-40 border"
                  /> */}
                  <p className="text-white text-lg">{item.clientName}</p>
                </div>
              </div>
              <Image
                src={item.clientImg}
                alt={item.clientName}
                width={140}
                height={140}
                className="rounded-full absolute -top-0 right-0"
              />
              <p className="text-base text-muted mt-24">{item.review}</p>
              <div className="flex mt-8 justify-center">
                <button className="text-white bg-linear-to-r text-sm from-error to-warning px-7 py-4 hover:from-white hover:to-white dark:hover:from-dark dark:hover:to-dark border font-semibold border-transparent hover:border-error hover:text-error rounded-md cursor-pointer">
                  {common("donate-btn")}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DonationSection;
