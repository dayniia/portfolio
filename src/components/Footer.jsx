import { FiGithub, FiTwitter, FiHeart } from 'react-icons/fi'

export default function Footer() {
    return (
        <footer className="py-10 px-6 border-t border-white/5">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="font-display text-sm gradient-text font-semibold">df.</p>
                <p className="text-text-muted text-xs flex items-center gap-1.5">
                    Built with{' '}
                    <FiHeart size={12} className="text-accent-purple" />
                    {' '}by Dina Fikru &mdash; {new Date().getFullYear()}
                </p>
                <div className="flex items-center gap-4">
                    <a
                        href="https://twitter.com/DynnF4481"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-muted hover:text-accent-purple transition-colors duration-300"
                        aria-label="Twitter"
                    >
                        <FiTwitter size={18} />
                    </a>
                    <a
                        href="https://github.com/dayniia"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-text-muted hover:text-accent-purple transition-colors duration-300"
                        aria-label="GitHub"
                    >
                        <FiGithub size={18} />
                    </a>
                </div>
            </div>
        </footer>
    )
}
