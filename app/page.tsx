import Image from "next/image";
import HeaderComponent from "@/app/ui/headers/HeaderComponent";
import DownloadContainerComponent from "@/app/ui/containers/DownloadContainerComponent";
import DownloadCard from "@/app/ui/cards/DownloadCard";
import FeaturesCarousel from "@/app/ui/features/FeaturesCarousel";
import FooterComponent from "@/app/ui/footers/FooterComponent";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center  bg-[#faefe1] font-sans dark:bg-black">
        <HeaderComponent/>
        <DownloadContainerComponent/>
        <DownloadCard/>
        <FeaturesCarousel/>
        <FooterComponent/>
    </div>
  );
}
