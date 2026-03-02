export default function About() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-24 md:py-32">
            <h1 className="font-playfair text-5xl md:text-7xl text-gold mb-12 italic text-center">
                The Obsession
            </h1>

            <article className="font-lato text-text/90 leading-relaxed space-y-8 text-lg font-light">
                <p>
                    It started with a single graham cracker crust that crumbled entirely too easily. It wasn&apos;t perfect, but the taste of the filling&mdash;rich, creamy, and undeniably luxurious&mdash;sparked something that would soon turn into a full-blown obsession.
                </p>

                <p>
                    Hello, I&apos;m the baker behind <span className="text-gold italic">The Cheesecake Diaries</span>. What began as a midnight attempt to recreate a dense New York style classic has evolved into a relentless pursuit of the perfect cheesecake in all its forms: baked, no-bake, burnt, swirled, and everything in between.
                </p>

                <p className="text-2xl font-playfair italic text-text text-center py-6 border-y border-white/5 my-12">
                    &quot;A great cheesecake doesn&apos;t just taste good; it commands the room.&quot;
                </p>

                <p>
                    This diary is an archive of triumphs, failures (we don&apos;t talk about the great water-bath leak of &apos;23), and the endless experimentation required to achieve that elusive, velvety texture. Whether you&apos;re here to find a foolproof recipe or to dive deep into the science of why your cheesecake cracked, you&apos;re in the right place.
                </p>

                <p className="pt-8">
                    Welcome to the dark side. We have cheesecake.
                </p>
            </article>

            <div className="mt-20 flex justify-center">
                <div className="w-16 h-[1px] bg-gold/50"></div>
            </div>
        </div>
    );
}
