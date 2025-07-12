import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { HelpCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { supabase } from '@/lib/supabaseClient';

const FAQPage = () => {
  const [faqSections, setFaqSections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFaqs = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('faqs')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) {
        console.error("Error fetching FAQs:", error);
      } else {
        const sections = data.reduce((acc, faq) => {
          if (!acc[faq.category]) acc[faq.category] = [];
          acc[faq.category].push(faq);
          return acc;
        }, {});

        const orderedSections = Object.keys(sections).map(category => ({
          category,
          faqs: sections[category],
        }));

        setFaqSections(orderedSections);
      }
      setLoading(false);
    };

    fetchFaqs();
  }, []);

  const renderAnswer = (answer) => {
    if (answer.includes('</')) {
      return <div dangerouslySetInnerHTML={{ __html: answer }} />;
    }
    if (answer.includes('https://') || answer.includes('http://')) {
      return (
        <Link to="/application" className="text-accent hover:underline font-semibold mt-2 inline-block">
          Click here to complete your application
        </Link>
      );
    }
    if (answer.includes('\n')) {
      return answer.split('\n').map((line, index) => (
        <p key={index} className="mb-2 last:mb-0">{line}</p>
      ));
    }
    return <p>{answer}</p>;
  };

  return (
    <>
      <Helmet>
        <title>FAQ - Southwest Virginia Chihuahua | Frequently Asked Questions</title>
        <meta name="description" content="Find answers to frequently asked questions about Southwest Virginia Chihuahua, our puppies, adoption process, health guarantees, and more." />
      </Helmet>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <section className="py-16 md:py-24 bg-gradient-to-b from-secondary/20 to-background">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <HelpCircle size={64} className="mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">
                Frequently Asked Questions
              </h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
                Everything you need to know about our puppies & adoption process.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="content-section">
          <div className="container mx-auto px-4 max-w-4xl">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
              </div>
            ) : (
              faqSections.map((section, sectionIndex) => (
                <motion.div
                  key={sectionIndex}
                  className="mb-12"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: sectionIndex * 0.1 }}
                >
                  <h2 className="text-3xl font-serif text-primary mb-6 border-b-2 border-accent pb-2">
                    {section.category}
                  </h2>
                  <Accordion type="single" collapsible className="w-full space-y-4">
                    {section.faqs.map((item, index) => (
                      <AccordionItem
                        value={`item-${sectionIndex}-${index}`}
                        key={item.id}
                        className="bg-white shadow-lg rounded-lg border border-transparent hover:border-accent/50 transition-colors duration-300"
                      >
                        <AccordionTrigger className="px-6 py-4 text-left text-lg font-serif text-primary hover:no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-t-lg data-[state=open]:bg-accent/10">
                          <span className="flex-1 text-left">{item.question}</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6 pt-2 text-text-secondary text-base leading-relaxed">
                          {renderAnswer(item.answer)}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </motion.div>
              ))
            )}

            <motion.div
              className="mt-16 text-center p-8 bg-accent/10 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-2xl font-serif text-primary mb-3">Can't Find Your Answer?</h3>
              <p className="text-text-secondary mb-4 max-w-2xl mx-auto">
                If you have any other questions, please don't hesitate to reach out. We're happy to help you on your journey to finding the perfect Chihuahua companion!
              </p>
              <Button asChild className="btn-primary">
                <Link to="/application">Contact & Application</Link>
              </Button>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default FAQPage;
