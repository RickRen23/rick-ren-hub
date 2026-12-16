"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/content/site";
import type { SearchItem } from "@/lib/types";
import { OrbitMark, SearchIcon } from "./Icons";
import SearchDialog from "./SearchDialog";
import ThemePanel from "./ThemePanel";

export default function SiteHeader({ searchItems }: { searchItems: SearchItem[] }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const brand = (
    <>
      <OrbitMark className="wordmark-mark" width={22} height={22} />
      <span>{siteConfig.name}</span>
    </>
  );

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner header-inner-solo">
          {isHome ? (
            <span className="wordmark wordmark-static">{brand}</span>
          ) : (
            <Link href="/" className="wordmark" aria-label="Rick Ren, home">
              {brand}
            </Link>
          )}

          <div className="header-actions">
            <button
              type="button"
              className="icon-button search-trigger"
              aria-label="Search"
              aria-haspopup="dialog"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon width={17} height={17} />
            </button>
            <ThemePanel />
          </div>
        </div>
      </header>

      <SearchDialog open={searchOpen} items={searchItems} onDismiss={() => setSearchOpen(false)} />
    </>
  );
}
