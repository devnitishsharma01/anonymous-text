'use client'
import React, {useEffect, useState} from 'react'
import {Dialog, Popover} from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import * as lockr from "lockr";
import { IS_LOGGED_IN, USER_DATA } from "@/utils/dataKey";

export default function AppHeader() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loginUser, setLoginUser] = useState({});

    useEffect(() => {
        setIsLoggedIn(lockr.get(IS_LOGGED_IN) === true);
        setLoginUser(lockr.get(USER_DATA));
    }, []);

    return (
        <header className="bg-yellow-300">
            <nav className="mx-auto flex max-w-7xl items-center justify-between  sm:px-6 lg:px-8"
                 aria-label="Global">
                {/* Logo */}
                <div className="flex lg:flex-1">
                    <a href="/" className="-m-1.5 p-1.5">
                        <span className="sr-only">home</span>
                        <img
                            className="h-[74px] "
                            src="/logo.png"
                            alt="Whisper Mail Box"
                        />
                    </a>
                </div>

                {/* Mobile menu button */}
                <div className="flex lg:hidden md:hidden">
                    <button
                        type="button"
                        className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-black border-0 bg-yellow-300"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <span className="sr-only">Open main menu</span>
                        <Bars3Icon className="h-6 w-6" aria-hidden="true"/>
                    </button>
                </div>

                {/* Navigation Links for Tablet and Laptop */}
                <Popover.Group className="hidden md:flex md:gap-x-8 lg:gap-x-12">
                    <a href="/" className="text-sm md:text-md font-semibold leading-6 text-gray-900">
                        Home
                    </a>
                    <a href="/about" className="text-sm md:text-md font-semibold leading-6 text-gray-900">
                        About
                    </a>
                    <a href="/contact" className="text-sm md:text-md font-semibold leading-6 text-gray-900">
                        Contact
                    </a>
                    <a href="/privacy" className="text-sm md:text-md font-semibold leading-6 text-gray-900">
                        Privacy
                    </a>
                    <a href="/terms" className="text-sm md:text-md font-semibold leading-6 text-gray-900">
                        Terms
                    </a>
                </Popover.Group>

                {/* Login/Logout Button for Laptop */}
                <div className="hidden lg:flex lg:flex-1 lg:justify-end">
                    {isLoggedIn ? (
                        <p className="text-sm md:text-md font-semibold leading-6 text-gray-900">{loginUser?.name}</p>
                    ) : (
                        <a href="/login" className="text-sm md:text-md font-semibold leading-6 text-gray-900">
                            Log in <span aria-hidden="true">&rarr;</span>
                        </a>
                    )}
                </div>
            </nav>

            {/* Mobile Menu */}
            <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
                <div className="fixed inset-0 z-10"/>
                <Dialog.Panel className="fixed inset-y-0.5 right-0 left-0

                bg-yellow-300 px-6 py-6 sm:max-w-sm sm:ring-1
                 sm:ring-gray-900/10">
                    <div className="flex items-center justify-between">
                        <a href="/" className="-m-1.5 p-1.5">
                            <span className="sr-only">Home</span>
                            <img className="h-8 w-auto" src="/logo_main.png" alt=""/>
                        </a>
                        <button
                            type="button"
                            className="-m-2.5 rounded-md p-2.5 text-black border-0 bg-yellow-300"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <span className="sr-only">Close menu</span>
                            <XMarkIcon className="h-6 w-6" aria-hidden="true"/>
                        </button>
                    </div>
                    <div className="mt-6 flow-root">
                        <div className="-my-6 divide-y divide-gray-500/10">
                            <div className="space-y-2 py-6">
                                <a href="/" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                                    Home
                                </a>
                                <a href="/about" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                                    About
                                </a>
                                <a href="/contact" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                                    Contact
                                </a>
                                <a href="/privacy" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                                    Privacy
                                </a>
                                <a href="/terms" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                                    Terms
                                </a>
                            </div>
                            <div className="py-6">
                                <a href="/login" className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                                    Log in
                                </a>
                            </div>
                        </div>
                    </div>
                </Dialog.Panel>
            </Dialog>
        </header>
    );
}
