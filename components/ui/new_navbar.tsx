"use client";

import { MailCheckIcon, MapPinCheck, Zap } from "lucide-react";

import CompanyLinks from "@/data/company-info";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavbarV2() {
  const pathname = usePathname();

  const isActive = (link: string) => {
    if (!link) return false;
    // Exact match OR treat the link as a parent (uncomment next line if desired)
    // return pathname === link || pathname.startsWith(link + "/");
    return pathname === link;
  };
  return (
    <nav className="md:max-w-[70%] w-full max-w-[90%] mx-auto py-4">
      <div className="flex flex-col">
        {/* Top turbine section  starts*/}
        <div className="flex items-center justify-between">
          <div className=""></div>
          <div className="w-[80%] overflow-hidden py-2 px-4 rounded-t-xl bg-black flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Zap className="text-primary size-4" />
              <p className="text-xs">24/7 Support: We&apos;re Here to Help</p>
            </div>
            <ul className="flex items-center gap-8">
              {" "}
              <div className="flex items-center gap-4">
                <MapPinCheck className="text-primary size-4" />
                <p className="text-xs">
                  Abuja, Federal Capital Territory, Nigeria
                </p>
              </div>
              <div className="flex items-center gap-4">
                <MailCheckIcon className="text-primary size-4" />
                <p className="text-xs">Info.Skytrack@gmail.com</p>
              </div>
            </ul>
          </div>
        </div>
        {/* Top turbine section  ends*/}

        {/* Bottom navbar section starts */}
        <div className="w-full rounded-l-3xl bg-primary flex items-center h-12 shadow-2xl justify-between overflow-hidden">
          <div className="h-full w-[20%] bg-white flex items-center justify-center p-2 rounded-br-3xl">
            {/* <Image
              src={"/logo.png"}
              alt="Logo"
              width={80}
              height={0}
              loading="lazy"
              className=""
            /> */}
            <h1 className="font-bold text-xl text-primary">
              Sky
              <span className="font-normal text-primary">Track</span>
            </h1>
          </div>
          <div className="flex h-full items-center gap-8">
            <div className="xlg:flex hidden justify-center  items-center text-white gap-6  text-sm font-medium cursor-pointer">
              {CompanyLinks.map((links) => {
                const href = links.subItems?.length ? "#" : links.link;
                const active = isActive(links.link);

                return (
                  <div key={links.title} className="">
                    <Link
                      href={href}
                      onClick={(e) => {
                        // If the item has subItems, prevent navigation (optional)
                        if (links.subItems?.length) {
                          e.preventDefault();
                          // you could also open submenu here
                        }
                      }}
                      className={`nav-link w-fit ${
                        active ? "nav-link-active" : ""
                      }`}
                    >
                      {links.title}
                    </Link>
                  </div>
                );
              })}
            </div>
            <button className="text-white h-full w-fit px-4 text-sm hover:bg-secondary smooth flex items-center justify-center bg-[#1A1933]">
              GET A QUOTE
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
