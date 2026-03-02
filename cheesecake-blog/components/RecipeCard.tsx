import Link from "next/link";
import { Recipe } from "@/data/dummy";

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
    return (
        <Link
            href={`/recipes/${recipe.id}`}
            className="block group bg-card rounded-lg overflow-hidden border border-white/5 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(201,169,110,0.15)] relative h-full flex flex-col"
        >
            <div className="p-8 flex flex-col items-center justify-center flex-grow text-center gap-4">
                <span className="text-5xl mb-2">{recipe.emoji}</span>
                <h3 className="font-playfair text-xl text-gold">{recipe.title}</h3>
                <p className="font-lato text-sm text-text/80 leading-relaxed font-light">
                    {recipe.description}
                </p>
            </div>

            <div className="bg-[#140e06] p-4 flex justify-between items-center border-t border-white/5 font-lato text-xs tracking-wider uppercase text-text/60 mt-auto">
                <span>{recipe.cookTime}</span>
                <span className={`
          ${recipe.difficulty === 'Easy' ? 'text-green-400/80' : ''}
          ${recipe.difficulty === 'Medium' ? 'text-yellow-400/80' : ''}
          ${recipe.difficulty === 'Hard' ? 'text-red-400/80' : ''}
        `}>
                    {recipe.difficulty}
                </span>
            </div>
        </Link>
    );
}
