import Image from "next/image";


export default function HeaderComponent () {
    return (
        <header className={'w-[90%] h-[7%] mx-auto rounded-full flex z-50 items-center justify-between px-4 py-5 fixed inset-0 top-1 shadow backdrop-blur-md bg-[#faefe1]/60 dark:bg-neutral-700/60'}>
            <Image src={'/icon.png'} alt={"Aurelius icon"} width={50} height={50}/>

            <ul className={'flex items-center justify-center list-none gap-10 '}>
                <li>
                    <a className={'hover:cursor-pointer hover:underline'} href="https://crisdev-pi.vercel.app">
                        Creator&#39;s portfolio
                    </a>
                </li>
                <li>
                    <a className={'hover:cursor-pointer hover:underline'} href="https://github.com/CrisD314159/aurelius">
                        GitHub
                    </a>
                </li>
            </ul>
        </header>
    )

}