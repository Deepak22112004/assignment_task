import React from 'react';
import Header from '../components/Header';
import Projects from '../components/Projects';
import Clients from '../components/Clients';
import ContactForm from '../components/ContactForm';
import Newsletter from '../components/Newsletter';

const LandingPage = () => {
  return (
    <div>
      <Header />
      <Projects />
      <Clients />
      <ContactForm />
      <Newsletter />
    </div>
  );
};

export default LandingPage;
