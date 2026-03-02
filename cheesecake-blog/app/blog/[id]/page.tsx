import { dummyPosts } from "@/data/dummy";
import { notFound } from "next/navigation";
import Link from "next/link";

export default function BlogPostPage({ params }: { params: { id: string } }) {
    const post = dummyPosts.find((p) => p.id === params.id);

    if (!post) {
        notFound();
    }

    return (
        <article className="max-w-3xl mx-auto px-6 py-20 md:py-32 animate-in fade-in duration-700">
            <Link href="/blog" className="font-lato text-xs tracking-widest uppercase text-gold/70 hover:text-gold mb-16 inline-block transition-colors">
                ← Back to Journal
            </Link>

            <header className="mb-20 text-center">
                <div className="flex items-center justify-center gap-4 text-xs tracking-[0.2em] font-lato text-gold uppercase opacity-80 mb-8">
                    <time>{post.date}</time>
                    <span className="w-1 h-1 rounded-full bg-gold/50"></span>
                    <span>{post.readTime}</span>
                </div>

                <h1 className="font-playfair text-5xl md:text-7xl text-text leading-tight mb-8">
                    {post.title}
                </h1>
            </header>

            <div className="prose prose-invert prose-p:font-lato prose-p:font-light prose-p:text-lg prose-p:leading-relaxed prose-p:text-text/90 max-w-none">
                {post.content}
            </div>

            <div className="mt-24 pt-12 border-t border-white/10 flex justify-center">
                <Link href="/blog" className="font-playfair italic text-2xl text-gold hover:text-white transition-colors">
                    Read more entries
                </Link>
            </div>
        </article>
    );
}
