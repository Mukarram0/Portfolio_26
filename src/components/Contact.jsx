import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaGithub, FaLinkedin, FaMapMarkerAlt, FaPhone, FaInstagram } from 'react-icons/fa';


const Contact = () => {
    const [state, handleSubmit] = useForm("xnpqnzlp");
  return (
    <motion.div
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1,y:0}}
    transition={{duration:1,ease:"easeOut"}}
    viewport={{amount:0.2}}
    id='contact'
    className='py-20 bg-dark-200'
    >
        <div className='container mx-auto px-6'>
            <h2 className='text-3xl text-center font-bold mb-4'>Get In
                <span className='text-purple'> Touch</span></h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>
                Have a project in mind want to collaborate? Let's talk!</p>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>
                {/* contact form */}
                <div>
                    {state.succeeded ? (
                    <p className="text-green-400 text-lg">
                        Thanks! Your message has been sent successfully.
                    </p>
                    ):
                    (<form onSubmit={handleSubmit} className='space-y-6'>
                        <div>
                            <label htmlFor="name" className='block text-gray-300 mb-2'>Your Name</label>
                            <input type="text" id='name'  name='name' placeholder='enter your name!' className='w-full bg-dark-300 
                            border border-dark-400 rounded-lg px-4 py-3 outline-none' minLength={3} required></input>
                            <ValidationError
                              prefix="Name"
                              field="name"
                              errors={state.errors}
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className='block text-gray-300 mb-2'>Email Address</label>
                            <input type="email" id='email' name='email' placeholder='you@example.com' className='w-full bg-dark-300 
                            border border-dark-400 rounded-lg px-4 py-3 outline-none' required></input>
                            <ValidationError
                              prefix="Email"
                              field="email"
                              errors={state.errors}
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className='block text-gray-300 mb-2'>Message</label>
                            <textarea  id='message' name='message' placeholder='write your message...' className='w-full h-40 bg-dark-300 
                            border border-dark-400 rounded-lg px-4 py-3 outline-none' minLength={10} required></textarea>
                            <ValidationError
                              prefix="Message"
                              field="message"
                              errors={state.errors}
                            />
                        </div>
                        <button
                        type="submit"
                        disabled={state.submitting}
                        className="w-full px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition disabled:opacity-50"
                        >
                        {state.submitting ? 'Sending...' : 'Send Message'}
                        </button>
                        <ValidationError errors={state.errors} />
                    </form>)}
                </div>
                {/* contact info */}
                <div className='space-y-8'>
                    <div className='flex items-start'>
                        <div className='text-purple text-2xl mr-4'>
                            <FaMapMarkerAlt />
                        </div>
                        <div>
                            <h3 className='text-lg font-semibold mb-2'>Location</h3>
                            <p className='text-gray-400'>Prayagraj,India</p>
                        </div>
                    </div>
                     <div className='flex items-start'>
                        <div className='text-purple text-2xl mr-4'>
                            <FaEnvelope />
                        </div>
                        <div>
                            <h3 className='text-lg font-semibold mb-2'>Email</h3>
                            <p className='text-gray-400'>Mukarramhussain30@gmail.com</p>
                        </div>
                    </div>
                    <div className='flex items-start'>
                        <div className='text-purple text-2xl mr-4'>
                            <FaPhone />
                        </div>
                        <div>
                            <h3 className='text-lg font-semibold mb-2'>Phone</h3>
                            <p className='text-gray-400'>+91 8288358787</p>
                        </div>
                    </div>
                    <div className='pt-4 '>
                        <h3 className='text-lg font-semibold mb-4'>Follow Me</h3>
                        <div className='flex space-x-4'>
                            <a href="https://github.com/Mukarram0" className='w-12 h-12 rounded-full bg-dark-300 
                            flex items-center justify-center text-purple hover:bg-purple
                             hover:text-white transition duration-300'>
                                <FaGithub />
                            </a>
                            <a href="https://www.linkedin.com/in/mukarram011/" className='w-12 h-12 rounded-full bg-dark-300 
                            flex items-center justify-center text-purple hover:bg-purple
                             hover:text-white transition duration-300'>
                                <FaLinkedin />
                            </a>
                            <a href="#" className='w-12 h-12 rounded-full bg-dark-300 
                            flex items-center justify-center text-purple hover:bg-purple
                             hover:text-white transition duration-300'>
                                <FaInstagram />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </motion.div>
  )
}

export default Contact