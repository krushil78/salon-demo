import { motion } from 'framer-motion';

export function AnimatedHeading({ as: Tag = 'h2', children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7 }}
    >
      <Tag className={`text-4xl font-semibold leading-tight md:text-6xl ${className}`}>{children}</Tag>
    </motion.div>
  );
}
