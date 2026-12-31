import Image from "next/image";

const logos = {
  zilo: { src: "/images/zilo.svg", width: 50, height: 46 },
  jsw: { src: "/images/jsw-one.svg", width: 86, height: 40 },
};

export default function CompanyLogo({ brand }: { brand: keyof typeof logos }) {
  // The adjacent heading already names the company.
  return (
    <Image
      {...logos[brand]}
      className={`company-logo ${brand}`}
      alt=""
      unoptimized
    />
  );
}
