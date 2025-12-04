"use client";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-transparent px-4 lg:px-10 xl:px-[134px]">
      <div className="max-w-[1300px] mx-auto">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src={encodeURI("/logo/lovedin_logo.svg")}
                alt="LovedIn logo"
                width={151}
                height={43}
                priority
              />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
