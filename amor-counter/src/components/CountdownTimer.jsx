import { useState, useEffect } from 'react';
import { intervalToDuration, parseISO } from 'date-fns';
import { formatInTimeZone, toZonedTime } from 'date-fns-tz';
import { motion } from 'framer-motion';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const brazilTimeZone = 'America/Sao_Paulo';
      const now = toZonedTime(new Date(), brazilTimeZone);
      const target = toZonedTime(parseISO(targetDate), brazilTimeZone);

      if (target > now) {
        const duration = intervalToDuration({
          start: now,
          end: target
        });

        // Calcular dias totais considerando meses e anos
        const totalDays = Math.floor((target - now) / (1000 * 60 * 60 * 24));

        setTimeLeft({
          days: totalDays,
          hours: duration.hours || 0,
          minutes: duration.minutes || 0,
          seconds: duration.seconds || 0
        });
      } else {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const timeUnits = [
    { value: timeLeft.days, label: 'Dias' },
    { value: timeLeft.hours, label: 'Horas' },
    { value: timeLeft.minutes, label: 'Minutos' },
    { value: timeLeft.seconds, label: 'Segundos' }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
      {timeUnits.map((unit, index) => (
        <motion.div
          key={unit.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="relative"
        >
          <motion.div
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-2xl border-2 border-pink-200"
          >
            <motion.div
              key={unit.value}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent"
            >
              {String(unit.value).padStart(2, '0')}
            </motion.div>
            <div className="text-sm md:text-lg font-semibold text-gray-600 mt-2">
              {unit.label}
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

export default CountdownTimer;
