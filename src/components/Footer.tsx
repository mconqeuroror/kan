import Link from "next/link";
import React from "react";

export function Footer() {
  return (
    <footer className="border-t border-secondary bg-white py-10 text-sm text-black">
      <div className="container flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="space-y-1">
          <div className="font-semibold text-black">ECKER-KÁN & PARTNERS</div>
          <div className="text-black">
            © {new Date().getFullYear()} ECKER-KÁN & PARTNERS. Všetky práva vyhradené.
          </div>
        </div>
        <div className="flex gap-6 text-black">
          <Link href="/gdpr" className="text-black hover:opacity-80">
            Podmienky ochrany súkromia a GDPR
          </Link>
          <a href="mailto:v.kan@ecker-kan.sk" className="text-black hover:opacity-80">
            v.kan@ecker-kan.sk
          </a>
        </div>
      </div>
    </footer>
  );
}


