import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section className="py-16">
      <h2 className="text-3xl font-bold text-center mb-8">About Us</h2>
      <div className="max-w-4xl mx-auto text-gray-700">
        <p className="mb-4">
          Welcome to our company! We are a dedicated team passionate about delivering innovative solutions across various industries.
        </p>
        <p className="mb-4">
          Our mission is to empower businesses and individuals through cutting-edge technology and creative strategies. With years of experience, we pride ourselves on our commitment to excellence and customer satisfaction.
        </p>
        <p>
          Learn more about our journey, values, and the team that Drives our success.
        </p>
      </div>
    </section>
  );
};

export default AboutUs;