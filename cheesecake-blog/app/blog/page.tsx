import BlogTeaser from "@/components/BlogTeaser";
import { dummyPosts } from "@/data/dummy";

export default function Blog() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-20 md:py-32">
            <div className="text-center mb-24">
                <h1 className="font-playfair text-6xl md:text-7xl italic text-gold mb-6">The Journal</h1>
                <p className="font-lato text-text/70 text-lg max-w-2xl mx-auto font-light leading-relaxed">
                    Reflections, techniques, and the occasional lament over an over-baked crust. A chronicle of the unending pursuit of the perfect slice.
                </p>
            </div>

            <div className="flex flex-col gap-16">
                {dummyPosts.map((post) => (
                    <div key={post.id}>
                        <BlogTeaser post={post} />
                    </div>
                ))}
            </div>
        </div>
    );
}
