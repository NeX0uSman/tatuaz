import { useReducedMotion, motion } from "framer-motion";

export default function GlitchHeading({ text, className = "" }: { text: string; className?: string }) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) {
    return <h1 className={className}>{text}</h1>;
  }
  return (
    <div className="relative inline-block">
      <h1 className={className}>{text}</h1>
      <motion.h1
        aria-hidden
        className={`${className} absolute inset-0 text-[#DC2626] mix-blend-multiply pointer-events-none`}
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: [0, 0.7, 0, 0.5, 0], x: [0, -4, 3, -2, 0] }}
        transition={{ duration: 0.5, delay: 1.2, ease: "easeInOut" }}
      >
        {text}
      </motion.h1>
      <motion.h1
        aria-hidden
        className={`${className} absolute inset-0 text-black mix-blend-multiply pointer-events-none`}
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: [0, 0.6, 0, 0.4, 0], x: [0, 4, -3, 2, 0] }}
        transition={{ duration: 0.5, delay: 1.25, ease: "easeInOut" }}
      >
        {text}
      </motion.h1>
    </div>
  );
}