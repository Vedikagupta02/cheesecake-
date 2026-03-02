import RecipeCard from "@/components/RecipeCard";
import { dummyRecipes } from "@/data/dummy";

export default function Recipes() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-white/10 pb-12">
                <div>
                    <h1 className="font-playfair text-5xl md:text-6xl text-text mb-6">Archive of Recipes</h1>
                    <p className="font-lato text-text/60 font-light max-w-xl text-lg">
                        From the fool-proof classics to the deeply experimental, browse our collection of meticulously tested cheesecake recipes.
                    </p>
                </div>

                <div className="flex gap-4 font-lato text-xs tracking-[0.2em] uppercase text-text/50">
                    <button className="text-gold border-b border-gold pb-1">All</button>
                    <button className="hover:text-gold transition-colors pb-1">Easy</button>
                    <button className="hover:text-gold transition-colors pb-1">Medium</button>
                    <button className="hover:text-gold transition-colors pb-1">Hard</button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {dummyRecipes.map((recipe) => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
            </div>
        </div>
    );
}
