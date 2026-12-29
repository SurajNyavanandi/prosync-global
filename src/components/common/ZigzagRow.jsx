import { motion } from "framer-motion";

/**
 * Reusable ZigzagRow Component
 * Alternates visual media and text left/right on desktop and stacks cleanly on mobile.
 * Uses Framer Motion whileInView with subtle fade-in and slide-in transitions.
 */
export default function ZigzagRow({
  image,
  imageAlt,
  reverse = false,
  children,
  className = "",
  aspectClassName = "aspect-[4/3]",
  imagePosition = "object-center",
}) {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center ${className}`}
    >
      {/* Visual Slot */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? 24 : -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`lg:col-span-6 ${reverse ? "lg:order-2" : "lg:order-1"}`}
      >
        <div
          className={`group relative w-full ${aspectClassName} rounded-2xl overflow-hidden bg-neutral-100 shadow-[0_4px_20px_rgba(11,31,51,0.06)] hover:shadow-[0_14px_38px_rgba(11,31,51,0.12)] transition-all duration-300`}
        >
          <img
            src={image}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${imagePosition} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
          />
        </div>
      </motion.div>

      {/* Text / Content Slot */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className={`lg:col-span-6 ${reverse ? "lg:order-1" : "lg:order-2"}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
