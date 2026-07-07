import { ArrowRight } from "lucide-react";

import { iconMap } from "@/components/icon-map";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ContentCard as ContentCardType } from "@/types/content";

type ContentCardProps = {
  item: ContentCardType;
  href: string;
};

export function ContentCard({ item, href }: ContentCardProps) {
  const Icon = iconMap[item.icon];

  return (
    <Card className="group h-full border-slate-200 bg-white/90 shadow-none transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-lift">
      <CardHeader>
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-primary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <CardTitle className="text-lg">{item.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-7 text-slate-600">{item.description}</p>
        {item.cta ? (
          <a
            href={href}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-blue-700"
          >
            {item.cta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        ) : null}
      </CardContent>
    </Card>
  );
}
