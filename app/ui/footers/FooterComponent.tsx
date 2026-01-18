import Image from "next/image";

export default function FooterComponent() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full mt-auto bg-[#faefe1] dark:bg-black pt-16 pb-8">
            <div className="w-[90%] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <div className="flex flex-col space-y-4">
                        <div className="flex items-center space-x-3">
                            <Image 
                                src="/icon.png" 
                                alt="Aurelius icon" 
                                width={40} 
                                height={40}
                            />
                            <h3 className="text-2xl font-bold">Aurelius</h3>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            Your personal journaling companion for LLM execution.
                        </p>
                    </div>
                    <div className="flex flex-col space-y-4">
                        <h4 className="font-semibold text-lg">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="#download" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hover:underline">
                                    Download
                                </a>
                            </li>
                            <li>
                                <a href="https://github.com/CrisD314159/aurelius" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hover:underline">
                                    GitHub
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Connect Section */}
                    <div className="flex flex-col space-y-4">
                        <h4 className="font-semibold text-lg">Connect</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="https://crisdev-pi.vercel.app" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hover:underline">
                                    Creator&#39;s Portfolio
                                </a>
                            </li>
                            <li>
                                <a href="https://github.com/CrisD314159" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hover:underline">
                                    Creator&#39;s GitHub
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-300 dark:border-gray-700 mb-6"></div>

                {/* Bottom Section */}
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        © {currentYear} Aurelius. made with ❤️ by Crisdev.
                    </p>
                    <div className="flex space-x-6 text-sm">
                        <a href="https://crisdev-pi.vercel.app/privacy-policy" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hover:underline">
                            Privacy Policy
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
