"use client";

import DonationFormContext from "@/app/context/donationContext";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useContext } from "react";

const UrgentDonation = () => {
  const common = useTranslations("COMMON");
  const donationInfo = useContext(DonationFormContext);
  return (
    <section className=" bg-[url('/images/background/donate-banner.jpg')] bg-cover sm:py-52 lg:py-14 py-8 bg-no-repeat">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
        <div
          className="bg-white dark:bg-dark max-w-50 w-full px-5 py-10 rounded-lg text-center mx-auto"
          data-aos="fade-right"
        >
          <h3 className="sm:text-2xl text-lg font-bold mb-5">
            قطره کیست؟
            {/* Child needs to go immediate medical surgery, Help. */}
          </h3>
          <p className="text-muted dark:text-white/60 sm:text-base text-sm mb-7">
            {/* A child needs immediate surgery. Your help can save a life please contribute to their urgent medical care. */}
            دغدغه تشکیل قطره از پاییز ۱۳۸۸ شروع شد، زمانی که دانشجویان دانشکده
            داروسازی دانشگاه علوم پزشکی تهران مشکلات بیماران در تامین دارو را
            مشاهده کردند و به فکر چاره افتادند. ما بعد از سال‌ها فعالیت
            دانشجویی، و بعد از ثبت رسمی به عنوان یک "سازمان مردم نهاد"،
            امیدواریم همچنان بتوانیم با همراهی شما به بیماران نیازمند خدمت
            برسانیم. ما هر کدام یک قطره‌ایم…
          </p>
          <button
            onClick={() => donationInfo?.setIsDonationOpen(true)}
            className="bg-linear-to-r from-primary to-secondary px-7 border text-sm font-semibold text-white border-transparent py-4 rounded-sm hover:from-transparent hover:to-transparent  hover:border-primary hover:text-primary"
          >
            {common("donate-btn")}
          </button>
        </div>
      </div>
    </section>
  );
};

export default UrgentDonation;
