"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import CinemaxLogo from "./cinemax-logo";
import ButtonText from "./buttons/button-text";
import { ChatBubbleOvalLeftIcon } from "@heroicons/react/24/outline";
import ButtonIcon from "./buttons/button-icon";

export default function Nav() {
    const pathname = usePathname();

    const links = [
        { href: "/", label: "Home" },
        { href: "/categories", label: "Categories" },
        { href: "/wishlist", label: "Wishlist" },
        { href: "/pricing", label: "Pricing" },
        { href: "/contact", label: "Contact" },
    ];

    return (
        <nav className="w-full container-block h-[10vh] flex justify-between items-center bg-(--secondary-color)">
            <div className="flex flex-row justify-between items-center">
                <CinemaxLogo />
                <div className="flex w-px h-[20px] bg-white opacity-30 ml-7 mr-7"></div>
                <div className="flex flex-row gap-[20px]">
                    {links.map((link) => {
                        const isActive = pathname === link.href;

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={` ${isActive
                                    ? "text-white"
                                    : "text-gray-400"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>
            </div>
            <div className="flex">
                <ButtonIcon className="bg-transparent border border-white text-white mr-4">
                    <ChatBubbleOvalLeftIcon className="h-5 w-5" />
                </ButtonIcon>
                <ButtonText className="bg-transparent border border-white text-white">
                    Log in
                </ButtonText>
                <ButtonText className="bg-white text-black ml-4">
                    Sign up
                </ButtonText>
            </div>
        </nav>
    );
}