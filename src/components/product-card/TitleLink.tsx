"use client";

import Link from "next/link";
import { FC } from "react";

interface TitleLinkProps {
  title: string;
  id: number;
}

export const TitleLink: FC<TitleLinkProps> = ({ title, id }) => {
  return (
    <Link href={`/products-server-version/${id}`} className="no-underline hover:underline">
      <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
        {title}
      </h2>
    </Link>
  );
};
