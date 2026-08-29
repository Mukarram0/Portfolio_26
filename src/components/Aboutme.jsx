import React from 'react';
import { motion } from 'framer-motion';
import { aboutInfo, assets } from '../assets/assets';

const Aboutme = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ amount: 0.2}}
      id="about"
      className="py-20 bg-dark-200"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          About<span className="text-purple"> Me</span>
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Turning ideas into practical web applications.
        </p>

        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 rounded-2xl overflow-hidden">
            <motion.img
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              viewport={{ amount: 0.2}}
              className="w-full h-80 md:h-full object-cover"
              src={assets.pp}
              alt="Mukarram Hussain"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            viewport={{ amount: 0.2, once: true }}
            className="md:w-1/2"
          >
            <div className="rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6">My <span className='text-purple'>Journey</span></h3>

              <p className="text-gray-300 mb-6">
                I'm Mukarram Hussain, an aspiring software developer currently
                pursuing a Master of Computer Applications at Aligarh Muslim
                University. I enjoy creating interesting, practical, and
                user-friendly web applications that turn ideas into real digital
                solutions.
              </p>

              <p className="text-gray-300 mb-12">
                I work with React, Node.js, Express.js, MongoDB, and MySQL,
                along with modern frontend tools such as Redux Toolkit, Tailwind
                CSS, Bootstrap, Material UI, and Framer Motion. I am actively
                seeking internship and full-time opportunities where I can
                learn, contribute, and grow as a software developer.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {aboutInfo.map((item, index) => (
                  <div
                    key={index}
                    className="h-full bg-dark-300 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-purple/10"
                    >
                    <div className="text-purple text-4xl mb-4">
                      <item.icon />
                    </div>

                    <h3 className="text-xl font-semibold mb-3">
                      {item.title}
                    </h3>

                    <p className="text-gray-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Aboutme;