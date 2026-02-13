import ContactForm from "@/components/Contact/Form";
import ContactInfo from "@/components/Contact/ContactInfo";
import Location from "@/components/Contact/OfficeLocation";
import Volunteer from "@/components/SharedComponent/Volunteer";
import React from "react";
import HeroSub from "@/components/SharedComponent/HeroSub";
import { Metadata } from "next";
import Causes from "@/components/Home/Causes";
import Stands from "@/components/Market/Stands";
import Members from "@/components/About/Members";

export const metadata: Metadata = {
  title: "Contact | Endeavor",
};

const page = () => {
  return (
    <>
      <HeroSub title="Market" />
      <Members />
    </>
  );
};

export default page;
