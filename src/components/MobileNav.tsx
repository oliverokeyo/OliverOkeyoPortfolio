"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import  { usePathname } from "next/navigation";
import Link from "next/link";
import { CiMenuFries } from "react-icons/ci";
import { cn } from "@/lib/utils";

const links = [
    {
        name: "Home",
        path: "/"
    },
    {
        name: "Services",
        path: "/services"
    },
    {
        name: "Resume",
        path: "/resume"
    },
    {
        name: "Work",
        path: "/work"
    },
    {
        name: "Contact",
        path: "/contact"
    }
];

const MobileNav = () => {
    const pathname = usePathname();
  return <Sheet>
    <SheetTrigger className="flex justify-center items-center">
        <CiMenuFries className="text-[32px] text-portfolio-accent" />
    </SheetTrigger>
    <SheetContent className="flex flex-col">
        {/* logo */}
        <div className="mt-32 mb-40 text-center text-2xl">
            <Link href ="/">
            <h1 className="text-4xl font-semibold">
                Oliver<span className="text-portfolio-accent">.</span>
                </h1>
            </Link>
        </div>
        {/* nav */}
        <nav className="flex flex-col gap-8 justify-center items-center">
            {links.map((link, index) => {
                return (
                    <Link href = {link.path} key={index} className={cn(
                        "text-xl capitalize text-white hover:text-portfolio-accent transition-all",
                        link.path === pathname && "text-portfolio-accent border-b-2 border-portfolio-accent"
                    )} >
                        {link.name}
                    </Link>
                );
            })}
        </nav>

    </SheetContent>
  </Sheet>
};

export default MobileNav;