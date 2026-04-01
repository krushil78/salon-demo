import { motion } from 'framer-motion';

export function SplitText({ text, className = '' }) {
  return (
    <span className={`inline-flex flex-wrap gap-x-2 ${className}`}>
      {text.split(' ').map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.06 }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
