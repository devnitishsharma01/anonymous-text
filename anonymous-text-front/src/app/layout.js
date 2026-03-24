import {Inter} from "next/font/google";
import "./globals.css";
import AppHeader from "@/component/base/AppHeader";
import AppFooter from "@/component/base/AddFooter";
import {GoogleTagManager} from '@next/third-parties/google'

const inter = Inter({subsets: ["latin"]});

export const metadata = {
    metadataBase: new URL('https://www.whispermailbox.com/'),
    title: "Whisper mail Box",
    description: "Transform your online experience with our versatile conversion tools! From currency conversion and unit conversions to file format transformations and more, our user-friendly tools make complex tasks a breeze. Streamline your workflow and maximize efficiency with our comprehensive suite of conversion solutions. Start converting effortlessly today!",
    openGraph:{
        images: '/api/image?title=Whisper mail Box'
    }
};

export default function RootLayout({children}) {
    return (
        <html lang="en">
        <body className={`${inter.className} `}>
        <AppHeader/>
        <main className="flex flex-col min-h-[calc(100vh-182px-68px)] items-center  max-w-screen-lg m-auto px-2">
            <div id="itw_728x90_1_bq_131_149"></div>
            {children}
        </main>
        <AppFooter/>

        </body>
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_ANALYTICS_ID}/>
        </html>
    );
}
