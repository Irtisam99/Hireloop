'use client';
import { usePathname } from "next/navigation";
import { Navbar } from "./navbar";

const SiteNavbar = () => {
    const pathname=usePathname();
    const isDashboard=pathname==="/dashboard" || pathname.startsWith("/dashboard/")
    const isCheckout=pathname.startsWith("/checkout")

    if(isDashboard || isCheckout) {
        return null;
    }
    return <Navbar></Navbar>
};

export default SiteNavbar;