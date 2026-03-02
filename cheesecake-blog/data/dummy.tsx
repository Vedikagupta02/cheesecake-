export type Recipe = {
    id: string;
    title: string;
    description: string;
    cookTime: string;
    difficulty: "Easy" | "Medium" | "Hard";
    emoji: string;
    ingredients: string[];
    instructions: string[];
};

export type BlogPost = {
    id: string;
    title: string;
    date: string;
    readTime: string;
    excerpt: string;
    content: React.ReactNode;
};

export const dummyRecipes: Recipe[] = [
    {
        id: "1",
        title: "Classic New York Style",
        description: "The dense, creamy, and undeniably rich classic featuring a subtle hint of lemon and a sturdy graham cracker crust.",
        cookTime: "1h 30m",
        difficulty: "Medium",
        emoji: "🗽",
        ingredients: [
            "1 1/2 cups graham cracker crumbs",
            "1/4 cup sugar",
            "5 tbsp unsalted butter, melted",
            "32 oz cream cheese, room temperature",
            "1 cup granulated sugar",
            "1 cup sour cream",
            "1 tsp vanilla extract",
            "3 large eggs"
        ],
        instructions: [
            "Preheat oven to 350°F (175°C).",
            "Mix graham cracker crumbs, sugar, and melted butter. Press into the bottom of a 9-inch springform pan.",
            "Bake crust for 10 minutes, then let it cool.",
            "In a large bowl, beat cream cheese and 1 cup sugar until smooth.",
            "Add sour cream and vanilla, mixing well.",
            "Add eggs one at a time, mixing on low speed just until combined.",
            "Pour filling over the crust.",
            "Bake at 325°F (160°C) for 1 hour, or until the center is almost set.",
            "Cool completely, then refrigerate for at least 4 hours before serving."
        ]
    },
    {
        id: "2",
        title: "Dark Chocolate Truffle",
        description: "Intense, dark, and utterly decadent. A chocolate lover's dream with an Oreo cookie crust and a velvety ganache top.",
        cookTime: "2h 00m",
        difficulty: "Hard",
        emoji: "🍫",
        ingredients: [
            "24 Oreo cookies, crushed",
            "6 tbsp unsalted butter, melted",
            "24 oz cream cheese, room temperature",
            "3/4 cup sugar",
            "8 oz dark chocolate, melted and cooled",
            "3 large eggs",
            "1/2 cup heavy cream (for ganache)",
            "4 oz dark chocolate chips (for ganache)"
        ],
        instructions: [
            "Preheat oven to 325°F (160°C).",
            "Combine crushed Oreos and melted butter. Press into a 9-inch springform pan.",
            "Bake for 10 minutes and let cool.",
            "Beat cream cheese and sugar until smooth.",
            "Blend in the melted chocolate.",
            "Add eggs one at a time, mixing just until blended.",
            "Pour filling over crust and bake for 55-60 minutes.",
            "Let cool, then chill.",
            "To make the ganache, heat heavy cream and pour over chocolate chips. Let sit for 5 minutes, then stir until smooth. Pour over chilled cheesecake."
        ]
    },
    {
        id: "3",
        title: "Basque Burnt Cheesecake",
        description: "Purposely scorched on the outside to deliver a sweet, caramelized, and slightly bitter crust with a beautifully creamy center.",
        cookTime: "1h 00m",
        difficulty: "Medium",
        emoji: "🔥",
        ingredients: [
            "32 oz cream cheese, room temperature",
            "1 1/2 cups sugar",
            "6 large eggs",
            "2 cups heavy cream",
            "1 tsp salt",
            "1 tsp vanilla extract",
            "1/3 cup all-purpose flour"
        ],
        instructions: [
            "Preheat oven to 400°F (200°C). Line a 9-inch round cake pan with two layers of parchment paper, ensuring it comes up over the sides.",
            "Beat cream cheese and sugar together until very smooth.",
            "Add eggs one at a time, incorporating fully.",
            "Slowly mix in heavy cream, salt, and vanilla.",
            "Sift the flour over the batter and fold gently until incorporated.",
            "Pour batter into the prepared pan.",
            "Bake for 60-65 minutes until deeply browned on top and still very jiggly in the center.",
            "Let cool completely in the pan before slicing."
        ]
    },
    {
        id: "4",
        title: "No-Bake Berry Swirl",
        description: "Light and refreshing with a vibrant blend of fresh raspberries and blueberries. Perfect for warm summer evenings.",
        cookTime: "4h chill",
        difficulty: "Easy",
        emoji: "🫐",
        ingredients: [
            "1 1/2 cups graham cracker crumbs",
            "1/3 cup melted butter",
            "1 cup fresh berries (raspberries, blueberries)",
            "2 tbsp sugar (for berry puree)",
            "16 oz cream cheese, softened",
            "1/2 cup powdered sugar",
            "1 cup heavy whipping cream",
            "1 tsp vanilla extract"
        ],
        instructions: [
            "Mix graham crumbs and melted butter. Press into a pie dish and chill.",
            "Blend the berries and 2 tbsp sugar in a food processor until smooth. Strain to remove seeds.",
            "Beat cream cheese and powdered sugar until smooth.",
            "In a separate bowl, whip heavy cream and vanilla to stiff peaks.",
            "Fold whipped cream into the cream cheese mixture.",
            "Pour half the filling into the crust. Drizzle with some berry puree.",
            "Add remaining filling and dot with the rest of the puree. Use a knife to swirl the puree into the filling.",
            "Refrigerate for at least 4 hours before serving."
        ]
    },
    {
        id: "5",
        title: "Salted Caramel Pecan",
        description: "A gorgeous balance of sweet and salty, topped with toasted crunchy pecans and a generously drizzled homemade caramel sauce.",
        cookTime: "1h 45m",
        difficulty: "Hard",
        emoji: "🍯",
        ingredients: [
            "1 1/2 cups digestive biscuit crumbs",
            "5 tbsp melted butter",
            "32 oz cream cheese, softened",
            "1 cup brown sugar",
            "4 eggs",
            "1/4 cup heavy cream",
            "1 cup chopped toasted pecans",
            "1/2 cup salted caramel sauce"
        ],
        instructions: [
            "Preheat oven to 325°F (160°C). Prepare crust with biscuits and butter in a 9-inch pan. Bake 10 mins.",
            "Beat cream cheese and brown sugar until fluffy.",
            "Add eggs one at a time, then mix in heavy cream.",
            "Pour over crust and bake in a water bath for 70 minutes.",
            "Turn off oven and let sit inside with door cracked for 1 hour.",
            "Chill overnight.",
            "Before serving, top with toasted pecans and a generous drizzle of salted caramel sauce."
        ]
    },
    {
        id: "6",
        title: "Matcha Green Tea",
        description: "Earthy, slightly grassy, and wonderfully balanced sweetness. The vibrant green color makes it a striking centerpiece.",
        cookTime: "1h 15m",
        difficulty: "Medium",
        emoji: "🍵",
        ingredients: [
            "1 1/2 cups crushed shortbread cookies",
            "4 tbsp melted butter",
            "24 oz cream cheese, softened",
            "1 cup sugar",
            "3 eggs",
            "2 tbsp high-quality culinary matcha powder",
            "1/2 cup heavy cream",
            "1 tsp vanilla extract"
        ],
        instructions: [
            "Preheat oven to 325°F (160°C). Form shortbread crust with butter. Bake 10 mins.",
            "In a small bowl, whisk matcha powder into heavy cream until completely dissolved and smooth.",
            "Beat cream cheese and sugar until smooth.",
            "Add the matcha mixture and vanilla.",
            "Add eggs one at a time, mixing on low speed.",
            "Pour over crust. Bake for 55 minutes in a water bath.",
            "Cool completely on a wire rack, then refrigerate to set."
        ]
    },
];

export const dummyPosts: BlogPost[] = [
    {
        id: "1",
        title: "The Midnight Bakery Run: A Quest for the Perfect Crust",
        date: "October 24, 2026",
        readTime: "4 min read",
        excerpt: "It was 1 AM when the craving hit. The kind of craving that only a perfectly buttery, crumbly graham crust could satisfy...",
        content: (
            <>
                <p>The &quot;perfect&quot; slice is a myth, they told me. But what if they&apos;re wrong? I found myself wandering the streets of Greenwich Village at 2 AM, haunted by the memory of a certain graham cracker crust. Was it too buttery? Too crumbly? These are the questions that keep me awake.</p>

                <p>I realized that the true pursuit of cheesecake is not just about the destination, but the excruciating, caloric journey. I&apos;ve decided to document every single variation, every failed water bath, and every crack that breaks my heart.</p>

                <h3 className="font-playfair text-3xl italic text-gold mt-12 mb-6">The Criteria</h3>
                <ul className="list-disc pl-6 flex flex-col gap-2 mb-8 text-text/80">
                    <li>Density vs. Fluffiness (The eternal struggle)</li>
                    <li>Crust Integrity (Does it shatter or crumble?)</li>
                    <li>The &quot;Tang&quot; Factor (Is it just sweet, or does it bite back?)</li>
                </ul>

                <p>Stay tuned. This is going to be a long, sweet ride.</p>
            </>
        )
    },
    {
        id: "2",
        title: "Why The Water Bath Actually Matters",
        date: "November 03, 2026",
        readTime: "7 min read",
        excerpt: "We've all been there: the dreaded crack right down the middle of your beautiful creation. Let me explain the magic of steam...",
        content: (
            <>
                <p>My kitchen is currently a disaster zone. There are springform pans of varying sizes stacked precariously on the counter. My stand mixer hasn&apos;t been turned off in what feels like days. And yet, I&apos;ve never been happier.</p>
                <p>The water bath (bain-marie) is often seen as an unnecessary hassle. Who wants to deal with boiling water, wrapping springform pans in foil, and the terrifying transfer to the oven racks?</p>
                <p>But let me explain the magic of steam.</p>
                <p>Cheesecakes are essentially custards. They rely on eggs to set, and eggs are notoriously finicky when it comes to heat. Without a water bath, the edges of the cheesecake cook much faster than the center. They puff up, dry out, and then collapse as they cool, pulling apart the surface and causing that disastrous crack.</p>
                <p>A water bath creates a humid, gentle environment. The water can never exceed 212°F (100°C), meaning the ambient heat around the pan is buffered. The cheesecake cooks slowly and evenly, edge to center, resulting in a perfectly smooth, uncracked, and unimaginably creamy texture.</p>
                <p>Is it a hassle? Yes. Is it worth it? Absolutely.</p>
            </>
        )
    },
    {
        id: "3",
        title: "Sourcing Vanilla Beans in the Dark",
        date: "November 12, 2026",
        readTime: "5 min read",
        excerpt: "Not all vanilla is created equal. Join me as we explore the deep, nuanced flavors of Madagascar versus Tahitian beans...",
        content: (
            <>
                <p>Not all vanilla is created equal.Join me as we explore the deep, nuanced flavors of Madagascar versus Tahitian beans.</p>
                < p > For the longest time, I thought vanilla extract was just... vanilla extract.But when relying on a flavor profile as delicate and pure as an unflavored cheesecake, the quality of your vanilla becomes paramount.</p>
                < p > Madagascar vanilla beans, often referred to as Bourbon vanilla, offer that classic, creamy, rich flavor we all recognize.It’s warm and profound.When I want a traditional New York slice to taste deeply nostalgic, I reach for Madagascar beans.</p>
                < p > Tahitian vanilla, on the other hand, is a revelation.It is floral, fruity, and complex.It introduces notes of cherry and anise.When I bake a lighter, airy cheesecake—perhaps something with a fruit compote—Tahitian vanilla elevates the whole experience.</p>
                < p > If there is one ingredient where you should absolutely ignore the budget, it is the vanilla.A true cheesecake enthusiast knows that those tiny black specks scattered throughout the slice are the hallmark of luxury.</p>
            </>
        )
    },
];
