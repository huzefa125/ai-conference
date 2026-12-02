import Link from "next/link";
import { SmartImage } from "@/components/ui/smart-image";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { formatDate, type BlogPost } from "@/lib/data/blog";

/** Post card used on the home page section and on /blog. */
export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden border border-border bg-card shadow-[var(--shadow-subtle)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-hover)] rounded-2xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
        <SmartImage
          src={post.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 bg-card/95 px-2.5 py-1 font-mono text-[12px] font-semibold uppercase tracking-widest text-tertiary-ink">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-xs text-muted-foreground">
          {formatDate(post.date)} · {post.readTime}
        </p>
        <h3 className="mt-2 text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-tertiary-strong">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-tertiary-strong">
          Read more
          <ArrowRightIcon size={14} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
