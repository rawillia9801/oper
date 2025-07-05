import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    quote: "My husband and I purchased our chihuahua puppy from SWVA Chihuahuas owned by Cristy and Robert Smith located in Marion, VA. We were fortunate to find SWVA and our puppy through the Good Dog website when she was a just a newborn. From day one Cristy kept us updated on our puppy’s health and also shared cute stories and pictures of our puppy every week. Cristy and Robert were great to work with. All their puppies are raised in a true family environment. Their daughters helped with raising our puppy and did a great job with socialization. Because of SWVA’s commitment to their litter’s care and family environment our new family addition blended right in with our family without any problems. We received our puppy’s health records, ACA registration papers together with other important information in a neat binder along with a huge puppy starter package. The adoption process was seamless. Our puppy is beautiful, and well socialized and has no fear. We couldn’t be happier or more in love with our lovely little baby girl.",
    author: "Theresa and Kevin"
  },
  {
    quote: "A special thank you to Southwestern Virginia Chihuahua and gooddog.com for bringing our precious little Chloe to us. We highly recommend and view it as a privilege to have a puppy from Southwestern Virginia Chihuahua. Cristy & Robert Smith were amazing to work with and are top notch breeders! They raise their chihuahuas as part of their family and it shows in the loving disposition of their puppies. Cristy went above and beyond in being responsive to our questions, sending pictures and keeping us informed about Chloe’s growth. The adoption process was easy and seamless",
    author: "Venna R"
  },
  {
    quote: "There’s not enough stars for this review. We spoke for a female puppy when one was available. Cristy let us know when she was available. We told her what we planned to name her and they started using her name so when we got her she recognized it. She is so very calm and happy. We have had chihuahuas for years and you can definitely tell if the parents are loved and cared for by the temperament of the puppy. Cristy and Robert love and care for their chihuahuas. I promise you will not be disappointed in this couple and their babies.",
    author: "Elizabeth G"
  },
  {
    quote: "Cristy and Robert are truly compassionate animal lovers. The chihuahuas from Southwest Virginia are cherished and treated like family pets until they find their forever homes. They share adorable pictures and heartwarming stories about each puppy's journey, and they also follow up to see how each fur baby is growing and thriving in their new families. I've had my fur baby for over a year and could not be more in love with him and happy that he's in my life. I'm in the process of getting o second puppy from Cristy and Robert and they have been absolutely wonderful with keeping me in mind for every little milestone the little one reaches so l don't miss a moment. I would recommend Southwest Virginia Chihuahua to anyone who is thinking of getting a chihuahua. I can't thank Cristy and Robert enough for changing my life and filling it with so much love in one tiny 4 pound package.",
    author: "Liz J"
  },
  {
    quote: "First let me start off with an apology to Christy and her spouse. I adopted a puppy from them in Oct 2024. We got off to a very bad start. I won't get into the nitty gritty but I was not nice and I am ashamed that I let my emotions take over my intelligence. So with that being said.......Christy I feel absolutely horrible about my reaction to the situation and ashamed of how I handled it. I wholeheartedly apologize to you and your family. The puppy we brought home brings some much into our lives. She fills my days and nights with love, mischief, excitement, challenges, games (that she has invented) and so much more. As you know we worked through the situation and I try to keep in touch with you. I know you care about all the puppies and want only the best for them. I am so glad that we have been able to exchange tips and tricks to help provide the best life for the little ones. As you know the decals I made for you were made with love for my little monster. If you need anything else from me I would gladly put the same love in to any request you have. One of the most important thing that our puppy has done is to help a little girl we got from another breeder. She has hydrocephalus and with that has some behavior and social concerns. Kricket has brought life into her world. They play, run, chase, clean each other, and are truly sisters. Without Kricket my little special need furbaby was quiet and mostly withdrawn. She is 100% turned around. Now if only Kricket could teach her where to use the potty. I can dream can't I",
    author: "Nona Deater"
  },
  {
    quote: "Best experience I could’ve asked for. Great customer service both before and after my purchase. I would 100% recommend this breeder for anyone looking for a chihuahua puppy. Thank you SWVA chihuahua for the new addition to our home.",
    author: "Jeremy B"
  }
];

const TestimonialCard = ({ quote, author, index }) => (
  <motion.div
    className="card p-8 flex flex-col"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
  >
    <Quote className="w-10 h-10 text-accent mb-4" />
    <p className="text-text-secondary italic mb-6 flex-grow">"{quote.replace(/SWVA Chihuahua/g, 'Southwest Virginia Chihuahua').replace(/SWVA Chihuahuas/g, 'Southwest Virginia Chihuahua')}"</p>
    <p className="text-primary font-semibold text-right mt-auto">– {author}</p>
  </motion.div>
);

const TestimonialsPage = () => {
  return (
    <>
      <Helmet>
        <title>Testimonials - Southwest Virginia Chihuahua</title>
        <meta name="description" content="Read reviews and testimonials from happy families who have adopted a Chihuahua puppy from Southwest Virginia Chihuahua." />
      </Helmet>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/10 to-background">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <Star size={64} className="mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Words from Our Families</h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
                We're honored to share the experiences of those who have welcomed a Southwest Virginia Chihuahua into their homes.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="content-section">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} {...testimonial} index={index} />
              ))}
            </div>
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default TestimonialsPage;