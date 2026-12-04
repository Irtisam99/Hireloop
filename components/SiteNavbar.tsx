'use client';
import { usePathname } from "next/navigation";
import { Navbar } from "./navbar";

const SiteNavbar = () => {
    const pathname=usePathname();
    const isDashboard=pathname==="/dashboard" || pathname.startsWith("/dashboard/")

    if(isDashboard) {
        return null;
    }
    return <Navbar></Navbar>
};

export default SiteNavbar;