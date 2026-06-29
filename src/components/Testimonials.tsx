import React from 'react';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { testimonialsData } from '../data/mockData';
import { useTranslation } from 'react-i18next';
import type { Testimonial } from '../data/mockData';

const TestimonialCard: React.FC<{ testimonial: Testimonial; index: number }> = ({ testimonial, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4, delay: index * 0.1 }}
    className="p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl hover:shadow-lg transition-all duration-300"
  >
    <Quote className="w-8 h-8 text-blue-200 dark:text-blue-900 mb-4" />
    <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 italic">
      "{testimonial.content}"
    </p>
    <div className="flex items-center gap-3">
      <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
        {testimonial.avatar}
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{testimonial.name}</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400">{testimonial.role} at {testimonial.company}</p>
      </div>
      <div className="ml-auto flex gap-0.5">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <span key={i} className="text-yellow-400 text-sm">★</span>
        ))}
      </div>
    </div>
  </motion.div>
);

const Testimonials: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            {t('testimonials.label')}
          </span>
          <h2 id="testimonials-heading" className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mt-2 mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;