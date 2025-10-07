import { motion } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';

const FloatingHearts = () => {
  const hearts = Array.from({ length: 15 }, (_, i) => i);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {hearts.map((i) => (
        <motion.div
          key={i}
          className="absolute text-pink-400 opacity-30"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 20 + 15}px`,
          }}
          initial={{ y: '100vh', rotate: 0 }}
          animate={{
            y: '-20vh',
            rotate: 360,
            x: [0, Math.random() * 100 - 50, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 15,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'linear',
          }}
        >
          <FaHeart />
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;
