import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";

const Logo: React.FC = () => {
  const common = useTranslations("COMMON");
  return (
    <Link href="/">
      <div>{common("logo")}</div>
      {/* <div className="absolute px-6 py-4 font-bold text-2xl">
        {common("logo")}
      </div> */}
      <Image
        src="/images/logo/logo.svg"
        alt="logo"
        width={160}
        height={50}
        style={{ width: "auto", height: "auto" }}
        quality={100}
        className="dark:hidden"
      />
      <Image
        src="/images/logo/logo-white.svg"
        alt="logo"
        width={160}
        height={50}
        style={{ width: "auto", height: "auto" }}
        quality={100}
        className="dark:block hidden"
      />
    </Link>
  );
};

export default Logo;
