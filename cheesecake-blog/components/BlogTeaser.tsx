import Link from "next/link";
import { BlogPost } from "@/data/dummy";

export default function BlogTeaser({ post }: { post: BlogPost }) {
    return (
        <article className="border-b border-white/10 pb-10 group cursor-pointer h-full">
            <Link href={`/blog/${post.id}`} className="block w-full h-full flex flex-col justify-between">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4 text-xs tracking-[0.2em] font-lato text-gold uppercase opacity-80">
                        <time>{post.date}</time>
                        <span className="w-1 h-1 rounded-full bg-gold/50"></span>
                        <span>{post.readTime}</span>
                    </div>

                    <h3 className="font-playfair text-2xl text-text group-hover:text-gold transition-colors duration-300">
                        {post.title}
                    </h3>

                    <p className="font-lato text-sm text-text/70 leading-relaxed font-light">
                        {post.excerpt}
                    </p>
                </div>

                <div className="mt-6 flex items-center gap-2 text-gold font-lato text-xs tracking-widest uppercase items-end">
                    <span className="group-hover:-translate-x-1 transition-transform duration-300">Read Article</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
                </div>
            </Link>
        </article>
    );
}
