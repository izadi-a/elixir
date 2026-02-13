import React from "react";
import Hero from "@/components/Home/Hero";
import Help from "@/components/Home/Help";
import Causes from "@/components/Home/Causes";
import FutureEvents from "@/components/Home/FutureEvents";
import UrgentDonation from "@/components/Home/UrgentDonation";
import Newsletter from "@/components/Home/NewsLetter";
import Testimonial from "@/components/Home/Testimonial";
import Volunteer from "@/components/SharedComponent/Volunteer";
import { useSession } from "next-auth/react";
import { getServerSession } from "next-auth";
import DonationSection from "@/components/Home/DonationSection";

export default async function Home() {
  // const { data: session } = useSession();
  // const session = await getServerSession(req, res, authOptions)

  // if (!session) {
  //   return <p>You must be signed in.</p>;
  // }

  return (
    <main>
      <Hero />
      <Help />
      <Causes />
      <FutureEvents />
      <UrgentDonation />
      <Newsletter />
      <DonationSection />
      {/* <Volunteer /> */}
      <UrgentDonation />
      <Testimonial />
    </main>
  );
}
