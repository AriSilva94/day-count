// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";
import CountdownTimer from "./components/CountdownTimer";
import FloatingHearts from "./components/FloatingHearts";
import { useRomanticMessage } from "./hooks/useRomanticMessage";

function App() {
  const targetDate = import.meta.env.VITE_TARGET_DATE;
  const message = useRomanticMessage();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <FloatingHearts />

      <div className="relative z-10 max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mb-4"
          >
            <FaHeart className="text-6xl md:text-8xl text-pink-500 drop-shadow-lg" />
          </motion.div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-red-600 mb-4 mx-auto max-w-5xl break-words pb-4">
            Nosso Amor em Contagem
          </h1>

          <motion.p
            key={message}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-lg md:text-2xl text-gray-700 font-medium max-w-3xl mx-auto px-4"
          >
            {message}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <CountdownTimer targetDate={targetDate} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 text-sm md:text-base">
            Contagem em horário de Brasília (BRT/BRST)
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default App;
