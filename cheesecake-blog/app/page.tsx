import Link from "next/link";
import RecipeCard from "@/components/RecipeCard";
import BlogTeaser from "@/components/BlogTeaser";
import { dummyRecipes, dummyPosts } from "@/data/dummy";

export default function Home() {
  const featuredRecipes = dummyRecipes.slice(0, 3);
  const latestPosts = dummyPosts.slice(0, 2);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[100vh] -mt-[89px] flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <video
          className="absolute top-0 left-0 w-full h-[100vh] object-cover z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          {/* Note: In a real app, /hero.mp4 would exist in public folder */}
          <source src="/hero.mp4" type="video/mp4" />
          {/* Fallback image if video fails/is missing */}
        </video>

        {/* Dark Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-[#0a0704]/45 z-10"></div>

        {/* Hero Content */}
        <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto">
          <h1 className="font-playfair italic text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight drop-shadow-2xl">
            Life is better with cheesecake in it
          </h1>
          <p className="font-lato text-gold tracking-[0.2em] uppercase text-sm md:text-base mb-12 opacity-90">
            Endless recipes. One obsession.
          </p>
          <Link
            href="/recipes"
            className="font-lato uppercase tracking-[0.2em] text-xs px-10 py-5 border border-gold text-gold hover:bg-gold hover:text-background transition-all duration-500 rounded-sm"
          >
            Explore Recipes
          </Link>
        </div>
      </section>

      {/* Featured Recipes Section */}
      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-playfair text-4xl text-text mb-4">Latest Creations</h2>
            <p className="font-lato text-text/60 font-light max-w-md">
              Fresh from the oven. Discover the most recently perfected additions to the collection.
            </p>
          </div>
          <Link
            href="/recipes"
            className="font-lato text-gold uppercase tracking-widest text-xs border-b border-gold/30 pb-1 hover:border-gold transition-colors block shrink-0"
          >
            View All Recipes →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-auto">
          {featuredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* Editorial Teasers Section */}
      <section className="py-24 px-6 md:px-12 bg-card border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-playfair text-4xl text-text mb-16 text-center">From The Journal</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            {latestPosts.map((post) => (
              <BlogTeaser key={post.id} post={post} />
            ))}
          </div>

          <div className="mt-20 text-center">
            <Link
              href="/blog"
              className="font-lato uppercase tracking-[0.2em] text-xs px-10 py-5 bg-transparent border border-white/20 text-text hover:border-gold hover:text-gold transition-all duration-300 rounded-sm inline-block"
            >
              Read The Journal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
