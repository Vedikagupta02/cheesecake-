import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="w-full sticky top-0 z-40 bg-background/90 backdrop-blur-sm border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between">
            <Link href="/">
                <h1 className="font-playfair italic text-gold text-2xl tracking-wide hover:opacity-80 transition-opacity">
                    The Cheesecake Diaries
                </h1>
            </Link>

            <div className="hidden md:flex gap-8 items-center">
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="font-lato uppercase text-xs tracking-[0.2em] text-text hover:text-gold relative group"
                    >
                        {link.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                ))}
            </div>
        </nav>
    );
}

const navLinks = [
    { name: "Home", href: "/" },
    { name: "Recipes", href: "/recipes" },
    { name: "Blog", href: "/blog" },
    { name: "Shops", href: "/shops" },
    { name: "About", href: "/about" },
    { name: "Newsletter", href: "/newsletter" },
];
