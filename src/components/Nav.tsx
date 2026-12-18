"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
        name: "resume",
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
]

const Nav = () => {
    const pathname = usePathname();
  return (
    <nav className="flex gap-8">
        {links.map((link, index) => {
            return (
                <Link href = {link.path} key={index} className={cn(
                    "capitalize font-medium hover:text-portfolio-accent transition-all",
                    link.path === pathname && "text-portfolio-accent border-b-2 border-portfolio-accent"
                )} >
                    {link.name}
                </Link>
            );
        })}
    </nav>
  );
};

export default Nav;