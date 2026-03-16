import { motion } from 'framer-motion'

export default function Loading() {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#121212]"
        >
            <div className="relative flex flex-col items-center">
                {/* Minimalist Logo/Initial */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                        duration: 1,
                        ease: "easeOut",
                    }}
                    className="relative mb-8"
                >
                    <div className="text-4xl md:text-5xl font-display font-semibold text-text-cream tracking-tighter">
                        DF<span className="text-accent-purple">.</span>
                    </div>
                    {/* Pulsing ring */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.1, 0.3],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -inset-4 rounded-full border border-accent-purple/30 pointer-events-none"
                    />
                </motion.div>

                {/* Loading Line */}
                <div className="w-32 h-[1px] bg-white/5 overflow-hidden rounded-full">
                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="w-full h-full bg-gradient-to-r from-transparent via-accent-purple to-transparent"
                    />
                </div>

                {/* Subtle text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-6 text-[10px] uppercase tracking-[0.3em] text-text-muted font-medium"
                >
                    Curating Experiences
                </motion.p>
            </div>
        </motion.div>
    )
}
