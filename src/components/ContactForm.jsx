import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';

const EMAILJS = {
  service: 'service_qsn4r9w',
  template: 'template_4hmf39e',
  key: 'uHys_O4ULy7CUrNjc',
};

export default function ContactForm() {
  const [status, setStatus] = useState('idle');
  const [replyTo, setReplyTo] = useState('');

  const container = {
    hidden: { opacity: 1, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.15,
      },
    },
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus('sending');
    setReplyTo(formData.get('email'));

    try {
      await emailjs.sendForm(
        EMAILJS.service,
        EMAILJS.template,
        form,
        { publicKey: EMAILJS.key }
      );

      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error('Email sending failed:', error);
      setStatus('error');
    }
  };

  return (
    <motion.form
      className='form'
      name='contact'
      onSubmit={handleSubmit}
      variants={container}
      initial='hidden'
      animate='visible'
    >
      <motion.label className='input-label' variants={item}>
        Name
        <input
          type='text'
          name='from_name'
          className='input-element'
          placeholder='John Doe'
          autoComplete='name'
          required
        />
      </motion.label>

      <motion.label className='input-label' variants={item}>
        Email
        <input
          type='email'
          name='reply_to'
          className='input-element'
          placeholder='johndoe@example.com'
          autoComplete='email'
          required
        />
      </motion.label>

    

      <motion.label className='input-label' variants={item}>
        Message
        <textarea
          name='message'
          className='input-element'
          placeholder='I have a project in mind...'
          rows={4}
          required
        />
      </motion.label>

      <motion.button
        type='submit'
        className='btn btn--primary form__btn'
        variants={item}
        disabled={status === 'sending'}
      >
        {status === 'sending' ? 'Sending...' : 'Send'}
      </motion.button>

      <motion.p
        className='form__status'
        role='status'
        aria-live='polite'
        variants={item}
      >
        {status === 'sent' &&
          `Thanks! Your message was sent successfully.`}

        {status === 'error' && (
          <>
            Something went wrong. Please try again or email me directly.
          </>
        )}
      </motion.p>
    </motion.form>
  );
}
