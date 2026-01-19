'use client'
import Image from "next/image";
import {motion} from "framer-motion";
import {useEffect, useState} from "react";

export default function DownloadCard(){
    const [so, setSo] = useState<'MacOs'|'Windows' |'Not supported'>('MacOs')
    const [downloadUrl, setDownloadUrl] = useState("#");

    useEffect(()=>{
        const so = navigator.userAgent
        if (/Mac/i.test(so)) {
            setSo('MacOs');
            setDownloadUrl("https://github.com/CrisD314159/aurelius/releases/download/v0.5.0/Aurelius-0.5.0.dmg")
        } else if (/Windows/i.test(so)) {
            setSo('Windows');
            setDownloadUrl("https://github.com/CrisD314159/aurelius/releases/download/v0.5.0/Aurelius-0.5.0.Setup.exe")
        }else {
            setSo('Not supported')
        }
    }, [setSo])

    return (
        <motion.div
            className="absolute translate-y-1/2 w-[80%] flex flex-col justify-center md:flex-row items-center gap-8 p-8
             backdrop-blur-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
        >
            <Image
                src={'/icon.png'}
                alt={'Aurelius logo'}
                width={200}
                height={200}
                className="drop-shadow-2xl"
            />

            <div className="flex flex-col gap-4 text-white">
                <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-200">
                    Handle Ollama LLMs on your machine
                </h1>
                <p className="text-lg text-neutral-900/70  dark:text-neutral-200/70">
                    Download Aurelius
                </p>

                <div className={'w-full flex items-center gap-5'}>
                    <motion.a
                        href={downloadUrl}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-4 px-6 py-3 rounded-xl font-semibold transition-all
                         bg-white/20 hover:bg-white/30 border border-white/30
                         backdrop-blur-sm text-neutral-900 dark:text-neutral-200 cursor-pointer"
                    >
                        { so === 'Not supported'
                            ? 'No supported device, available on Windows and MacOs Only'
                            : `Download for ${so}`
                        }
                    </motion.a>
                    <motion.a
                        href="https://github.com/CrisD314159/aurelius"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-4 px-6 py-3 rounded-xl font-semibold transition-all
                         bg-white/20 hover:bg-white/30 border border-white/30
                         backdrop-blur-sm text-neutral-900 dark:text-neutral-200 cursor-pointer"
                    >
                       Visit GitHub repo
                    </motion.a>

                </div>
            </div>
        </motion.div>
    )
}