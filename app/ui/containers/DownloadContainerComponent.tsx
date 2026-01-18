'use client'
import RayBackground from "@/app/ui/backgrounds/RayBackground";

export default function DownloadContainerComponent(){
    return(
        <div className={'w-full relative h-screen'} id="download">
            <RayBackground
                raysColor="#009b0b"
                raysSpeed={1.8}
                lightSpread={1}
                fadeDistance={2}
                mouseInfluence={0.1}
                noiseAmount={0.3}
                className="custom-rays"
            />


        </div>
    )

}