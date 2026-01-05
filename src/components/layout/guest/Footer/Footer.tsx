import Link from "next/link";

const LINKS = [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/privacy", label: "Privacy" },
] as const;

export default function Footer() {
    return (
        <footer className="border-t border-gray-200/80 bg-white text-gray-600">
            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold text-gray-900">My App</span>
                        <span className="text-sm text-gray-600">
                            © {new Date().getFullYear()} My App. All rights reserved.
                        </span>
                    </div>

                    <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        {LINKS.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                className="text-gray-600 hover:text-gray-900 transition-colors"
                            >
                                {l.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
        </footer>
    );
}
