import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dog, ChevronRight, ShieldCheck, HeartHandshake, Quote, Info, Megaphone, Link as LinkIcon, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabaseClient';
const FeatureCard = ({
  icon,
  title,
  description,
  delay
}) => <motion.div className="card card-interactive p-6 text-center bg-white/70 backdrop-blur-sm h-full" initial={{
  opacity: 0,
  y: 50
}} animate={{
  opacity: 1,
  y: 0
}} transition={{
  duration: 0.5,
  delay
}}>
    <div className="flex justify-center mb-4">
      {React.cloneElement(icon, {
      size: 48,
      className: "text-primary"
    })}
    </div>
    <h3 className="text-xl font-serif font-semibold text-primary mb-2">{title}</h3>
    <p className="text-text-secondary text-sm">{description}</p>
  </motion.div>;
const HomePage = () => {
  const [homeContent, setHomeContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const defaultContent = {
    features_title: 'Why Choose Southwest Virginia Chihuahua?',
    passion_text: 'At Southwest Virginia Chihuahua, we believe that Chihuahuas are more than just pets; they are family. Our breeding program is built on a foundation of love, responsible practices, and a deep understanding of the breed. We strive to produce puppies that are not only beautiful but also embody the joyful and spirited nature of Chihuahuas.'
  };
  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      const {
        data,
        error
      } = await supabase.from('page_content').select('content').eq('page_name', 'home').single();
      if (error || !data) {
        console.error("Error fetching homepage content, using default:", error);
        setHomeContent(defaultContent);
      } else {
        setHomeContent({
          ...defaultContent,
          ...data.content
        });
      }
      setLoading(false);
    };
    fetchContent();
  }, []);
  return <>
      <Helmet>
        <title>Southwest Virginia Chihuahua - Adorable Chihuahua Puppies for Sale in SW Virginia</title>
        <meta name="description" content="Discover your perfect Chihuahua puppy at Southwest Virginia Chihuahua. We specialize in breeding healthy, happy, and well-socialized Chihuahuas in Southwest Virginia. Find your new best friend today!" />
      </Helmet>

      <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} transition={{
      duration: 0.5
    }}>
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 bg-gradient-to-br from-secondary/30 via-background to-accent/20 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img alt="Abstract soft background pattern of paw prints and hearts" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1601563983386-4c9f1bba43f9" />
          </div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.div initial={{
            opacity: 0,
            scale: 0.8
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.8,
            delay: 0.2,
            type: 'spring',
            stiffness: 100
          }}>
              <Dog size={80} className="mx-auto mb-6 text-primary animate-subtle-pulse" />
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-primary mb-6 leading-tight">Southwest Virginia Chihuahua</h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10">
                Breeding exceptional Chihuahua puppies with love, dedication, and a commitment to quality. Find your tiny companion with a big heart.
              </p>
              <div className="space-x-0 space-y-4 sm:space-x-4 sm:space-y-0">
                <Button asChild size="lg" className="btn-primary group w-full sm:w-auto">
                  <Link to="/available-puppies">
                    View Available Puppies <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="btn-outline-primary group w-full sm:w-auto">
                  <Link to="/about-us">
                    Learn More About Us <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Revamp Notice Section */}
        <section className="content-section bg-accent/10">
          <div className="container mx-auto px-4">
            <div className="card p-8 bg-white/80 backdrop-blur-sm text-center">
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }}>
                <Info size={48} className="mx-auto mb-4 text-primary" />
                <h2 className="text-2xl md:text-3xl font-serif text-primary mb-4">Our Website is Getting a Makeover!</h2>
                <p className="text-text-secondary max-w-3xl mx-auto">
                  We're currently revamping our website to bring you an even better experience. Not all features are fully functional yet, and we appreciate your patience as we put the finishing touches on everything. Thank you for visiting!
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Updates Section */}
        <section className="content-section">
          <div className="container mx-auto px-4">
            <div className="section-title">
              <h2 className="text-3xl md:text-4xl font-serif">Latest Updates</h2>
              <p className="mt-4 text-lg text-text-secondary">
                Exciting things are happening at Southwest Virginia Chihuahua!
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div className="card p-8" initial={{
              opacity: 0,
              x: -30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }}>
                <Megaphone size={32} className="text-accent mb-4" />
                <h3 className="text-xl font-serif text-primary mb-2">New Puppy Portal & Website Revamp</h3>
                <p className="text-text-secondary">We're thrilled to announce the launch of our new Puppy Portal and a complete website redesign. These updates make it easier than ever to find your perfect puppy and manage your adoption process.</p>
              </motion.div>
              <motion.div className="card p-8" initial={{
              opacity: 0,
              x: 30
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }}>
                <LinkIcon size={32} className="text-accent mb-4" />
                <h3 className="text-xl font-serif text-primary mb-2">Introducing Chihuahua HQ</h3>
                <p className="text-text-secondary">We've launched <a href="https://www.chihuahuahq.com" target="_blank" rel="noopener noreferrer" className="font-bold underline">ChihuahuaHQ.com</a>, a comprehensive resource for new and experienced owners. We highly recommend all new buyers explore this valuable information hub.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="content-section content-section-alt">
          <div className="container mx-auto px-4">
            <div className="section-title">
              {loading ? <Loader2 className="animate-spin mx-auto" /> : <h2 className="text-3xl md:text-4xl font-serif">{homeContent?.features_title}</h2>}
              <p className="mt-4 text-lg text-text-secondary">
                We are passionate about raising healthy, happy, and well-adjusted Chihuahuas.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Link to="/health-guarantee">
                <FeatureCard icon={<ShieldCheck />} title="Health Guarantee" description="Our puppies come with a comprehensive health guarantee, ensuring a healthy start for your new family member." delay={0.1} />
              </Link>
              <Link to="/ethical-breeding">
                <FeatureCard icon={<HeartHandshake />} title="Ethical Breeding" description="We adhere to the highest ethical breeding standards, prioritizing the well-being and temperament of our dogs." delay={0.2} />
              </Link>
            </div>
          </div>
        </section>

        {/* Good Dog Badge Section */}
        <section className="content-section">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif text-primary mb-6">Proudly Recognized</h2>
              <a href="https://pay.gooddog.com/southwest-virginia-chihuahua-virginia" target="_blank" rel="noopener noreferrer" className="inline-block">
                <img 
                  src="https://storage.googleapis.com/hostinger-horizons-assets-prod/7dd13a51-fa61-400a-bd4a-8701ab3a229f/445dcf5d4dade8a82486a86e05098967.png" 
                  alt="Good Dog Responsible Breeding Program Badge" 
                  className="h-48 md:h-56 mx-auto hover:scale-105 transition-transform duration-300"
                />
              </a>
              <p className="text-text-secondary max-w-2xl mx-auto mt-4">
                We are proud to be part of Good Dog's Responsible Breeding Program, which recognizes breeders who prioritize the health and well-being of their dogs.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Call to Action - About Us */}
        <section className="content-section bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <motion.div className="md:w-1/2" initial={{
              opacity: 0,
              x: -50
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6
            }}>
                <img alt="A beautiful, well-groomed Chihuahua posing proudly" className="rounded-xl shadow-2xl w-full h-auto max-h-[400px] object-cover" src="https://images.unsplash.com/photo-1490105888116-a29f804d89e4" />
              </motion.div>
              <motion.div className="md:w-1/2" initial={{
              opacity: 0,
              x: 50
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: 0.2
            }}>
                <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">Our Passion for Chihuahuas</h2>
                <p className="text-text-secondary mb-6">
                  {loading ? <Loader2 className="animate-spin" /> : homeContent?.passion_text}
                </p>
                <Button asChild size="lg" className="btn-accent group">
                  <Link to="/our-dogs">
                    Meet Our Family <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section className="content-section">
          <div className="container mx-auto px-4">
            <div className="section-title">
              <h2 className="text-3xl md:text-4xl font-serif">Happy Families</h2>
              <p className="mt-4 text-lg text-text-secondary">
                Hear what our wonderful clients have to say about their Southwest Virginia Chihuahua companions.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div className="card p-8 flex flex-col" initial={{
              opacity: 0,
              scale: 0.9
            }} whileInView={{
              opacity: 1,
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              delay: 0.1
            }}>
                <Quote className="w-8 h-8 text-accent mb-4" />
                <p className="text-text-secondary italic text-center mb-4 flex-grow">"My husband and I purchased our chihuahua puppy from SWVA Chihuahuas... The adoption process was seamless. Our puppy is beautiful, and well socialized and has no fear. We couldn’t be happier or more in love with our lovely little baby girl."</p>
                <p className="text-primary font-semibold text-center mt-auto">– Theresa and Kevin</p>
              </motion.div>
              <motion.div className="card p-8 flex flex-col" initial={{
              opacity: 0,
              scale: 0.9
            }} whileInView={{
              opacity: 1,
              scale: 1
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.5,
              delay: 0.2
            }}>
                <Quote className="w-8 h-8 text-accent mb-4" />
                <p className="text-text-secondary italic text-center mb-4 flex-grow">"A special thank you to Southwestern Virginia Chihuahua... Cristy & Robert Smith were amazing to work with and are top notch breeders! They raise their chihuahuas as part of their family and it shows in the loving disposition of their puppies."</p>
                <p className="text-primary font-semibold text-center mt-auto">– Venna R</p>
              </motion.div>
            </div>
             <div className="text-center mt-12">
                <Button asChild size="lg" className="btn-secondary group">
                  <Link to="/testimonials">
                    Read More Stories <ChevronRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
          </div>
        </section>

        {/* Final Call to Action */}
        <section className="content-section bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }}>
              <h2 className="text-3xl md:text-4xl font-serif mb-6">Ready to Find Your Furry Friend?</h2>
              <p className="text-lg md:text-xl text-secondary max-w-xl mx-auto mb-10">
                Your new best friend is waiting. Explore our available puppies or get in touch to learn more about upcoming litters.
              </p>
              <Button asChild size="xl" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-10 py-4 group">
                <a href="https://portal.swvachihuahua.com/" target="_blank" rel="noopener noreferrer">
                  Start Your Application <Dog size={22} className="ml-3 group-hover:scale-110 transition-transform" />
                </a>
              </Button>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </>;
};
export default HomePage;