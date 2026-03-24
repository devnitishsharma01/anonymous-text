"use client"
import { useEffect, useState } from "react";
import { get } from 'lockr';
import { getApi } from "@/utils/common";
import { MESSAGE } from "@/utils/api";
import { usePathname, useRouter } from "next/navigation";

const ShareSecretLink = () => {
    const pathname = usePathname();
    const router = useRouter();
    const [copySuccess, setCopySuccess] = useState(false);
    const [loginUser, setLoginUser] = useState({});
    const [encodedUrl, setEncodedUrl] = useState(pathname);
    const [messageCount, setMessageCount] = useState(0);

    useEffect(() => {
        if (window) setEncodedUrl(window.location.origin);
    }, [pathname]);

    useEffect(() => {
        setLoginUser(get("user_data"));
    }, []);

    useEffect(() => {
        fetchMessageCount();
    }, []);

    const fetchMessageCount = async () => {
        try {
            const response = await getApi(MESSAGE);
            setMessageCount(response?.count);
        } catch (error) {
            console.error("Error fetching message count:", error);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(`${encodedUrl}/secret-message/user/${loginUser?.share_id}`)
            .then(() => {
                setCopySuccess(true);
                setTimeout(() => setCopySuccess(false), 3000); // Reset success message after 3 seconds
            })
            .catch(err => console.error("Failed to copy text:", err));
    };

    return (
        <div className="w-full flex items-center justify-center bg-gray-100 p-4">
            <div className="w-full p-6 text-center space-y-6">

                {/* Button with Notification Badge */}
                <button
                    onClick={() => router.push('/secret-message')}
                    className="relative inline-flex float-end items-center p-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 dark:bg-blue-500"
                >
                    <svg className="w-2 h-2" aria-hidden="true" fill="currentColor" viewBox="0 0 20 16">
                        <path d="M10.036 8.278L19.294.488A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z" />
                        <path d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z" />
                    </svg>
                    <div className="absolute -top-2 -right-2 inline-flex items-center justify-center w-4 h-4 text-xs font-bold text-white bg-red-500 border-2 border-white rounded-full dark:border-gray-900">
                        {messageCount}
                    </div>
                </button>

                {/* Welcome Message */}
                <p className="text-2xl text-yellow-500">
                    Hi, Welcome {loginUser?.name}! Your link is ready!
                </p>

                {/* Banner Image */}
                <img
                    src="https://source.unsplash.com/1600x900/?technology,communication" // Replace with your preferred image URL
                    alt="Course Banner"
                    className="w-full h-56 object-cover rounded-lg"
                />

                {/* Share Link Section */}
                <label htmlFor="course-url" className="text-sm font-medium text-gray-900 dark:text-white block">
                    Share the course link below with your friends:
                </label>
                <div className="relative">
                    <input
                        id="course-url"
                        type="text"
                        className="w-full bg-gray-50 border border-gray-300 text-gray-500 text-sm rounded-lg py-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-400 focus:ring-blue-500 focus:border-blue-500"
                        value={`${encodedUrl}/secret-message/user/${loginUser?.share_id}`}
                        readOnly
                    />
                    <button
                        onClick={copyToClipboard}
                        className="absolute -right-1.5 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg p-2"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 18 20">
                            <path d="M16 1h-3.278A1.992 1.992 0 0 0 11 0H7a1.993 1.993 0 0 0-1.722 1H2a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2Zm-3 14H5a1 1 0 0 1 0-2h8a1 1 0 0 1 0 2Zm0-4H5a1 1 0 0 1 0-2h8a1 1 0 1 1 0 2Zm0-5H5a1 1 0 0 1 0-2h2V2h4v2h2a1 1 0 1 1 0 2Z"/>
                        </svg>
                    </button>
                    {copySuccess && (
                        <div className="absolute right-0 top-full mt-2 text-green-600 text-sm">
                            Link copied to clipboard!
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ShareSecretLink;
