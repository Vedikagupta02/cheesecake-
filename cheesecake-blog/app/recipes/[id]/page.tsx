import { dummyRecipes } from "@/data/dummy";
import { notFound } from "next/navigation";
import Link from "next/link";

export default function RecipePage({ params }: { params: { id: string } }) {
    const recipe = dummyRecipes.find((r) => r.id === params.id);

    if (!recipe) {
        notFound();
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-20 md:py-32 animate-in fade-in duration-700">
            <Link href="/recipes" className="font-lato text-xs tracking-widest uppercase text-gold/70 hover:text-gold mb-16 inline-block transition-colors">
                ← Back to Recipes
            </Link>

            <header className="mb-20 text-center flex flex-col items-center">
                <span className="text-7xl md:text-8xl mb-6">{recipe.emoji}</span>
                <h1 className="font-playfair text-5xl md:text-7xl text-gold mb-8">{recipe.title}</h1>
                <p className="font-lato text-xl text-text/80 font-light max-w-2xl leading-relaxed">
                    {recipe.description}
                </p>

                <div className="flex gap-8 mt-12 pt-12 border-t border-white/10 font-lato text-xs tracking-[0.2em] uppercase text-text/60 w-full justify-center">
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-gold">Time</span>
                        <span>{recipe.cookTime}</span>
                    </div>
                    <div className="flex flex-col items-center gap-2">
                        <span className="text-gold">Difficulty</span>
                        <span>{recipe.difficulty}</span>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 md:gap-24">
                <section>
                    <h2 className="font-playfair text-3xl text-gold italic mb-8 border-b border-white/10 pb-4">Ingredients</h2>
                    <ul className="flex flex-col gap-4 font-lato text-text/90 font-light leading-relaxed">
                        {recipe.ingredients?.map((ingredient, i) => (
                            <li key={i} className="flex gap-4 items-start">
                                <span className="text-gold/50 mt-1">•</span>
                                <span>{ingredient}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                <section>
                    <h2 className="font-playfair text-3xl text-gold italic mb-8 border-b border-white/10 pb-4">The Method</h2>
                    <ol className="flex flex-col gap-8 font-lato text-text/90 font-light leading-relaxed">
                        {recipe.instructions?.map((instruction, i) => (
                            <li key={i} className="flex gap-6 items-start">
                                <span className="text-gold font-playfair italic text-2xl leading-none">{i + 1}</span>
                                <span className="pt-1">{instruction}</span>
                            </li>
                        ))}
                    </ol>
                </section>
            </div>
        </div>
    );
}
