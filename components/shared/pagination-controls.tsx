"use client";

import { usePathname, useSearchParams } from "next/navigation";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import type { ApiMeta } from "@/lib/types";

export const PaginationControls = ({ meta }: { meta: ApiMeta }) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const totalPage = meta.totalPage ?? Math.ceil(meta.total / meta.limit) ?? 1;

  if (totalPage <= 1) return null;

  const hrefForPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    return `${pathname}?${params.toString()}`;
  };

  const pages = Array.from({ length: totalPage }, (_, i) => i + 1).filter(
    (page) => page === 1 || page === totalPage || Math.abs(page - meta.page) <= 1,
  );

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={meta.page > 1 ? hrefForPage(meta.page - 1) : undefined}
            aria-disabled={meta.page <= 1}
            className={meta.page <= 1 ? "pointer-events-none opacity-50" : undefined}
          />
        </PaginationItem>
        {pages.map((page, index) => (
          <PaginationItem key={page}>
            {index > 0 && pages[index - 1] !== page - 1 ? (
              <span className="px-2 text-sm text-muted-foreground">…</span>
            ) : null}
            <PaginationLink href={hrefForPage(page)} isActive={page === meta.page}>
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext
            href={meta.page < totalPage ? hrefForPage(meta.page + 1) : undefined}
            aria-disabled={meta.page >= totalPage}
            className={meta.page >= totalPage ? "pointer-events-none opacity-50" : undefined}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
