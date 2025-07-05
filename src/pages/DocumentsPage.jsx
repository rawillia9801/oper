import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FileText, Download, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from "@/components/ui/use-toast";

const documentsData = [
  { id: 1, title: "Puppy Adoption Contract (Sample)", description: "A sample of our standard adoption agreement outlining terms and responsibilities.", type: "PDF", size: "150KB", fileKey: "sample-adoption-contract" },
  { id: 2, title: "Health Guarantee Information", description: "Details regarding our comprehensive health guarantee for all puppies.", type: "PDF", size: "120KB", fileKey: "health-guarantee-info" },
  { id: 3, title: "New Puppy Checklist", description: "A helpful checklist to prepare for your new Chihuahua's arrival.", type: "PDF", size: "90KB", fileKey: "new-puppy-checklist" },
  { id: 4, title: "Chihuahua Care Guide (Basic)", description: "Basic care tips for feeding, grooming, and training your Chihuahua.", type: "PDF", size: "250KB", fileKey: "chihuahua-care-guide" },
];

const DocumentCard = ({ doc, index }) => {
  const { toast } = useToast();
  const handleDownload = () => {
    toast({
      title: "🚧 Download Feature Not Implemented",
      description: `Downloading "${doc.title}" isn't functional yet. This is a placeholder for file downloads. You can request this feature! 🚀`,
      duration: 5000,
    });
  };

  return (
    <motion.div
      className="card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="flex items-center gap-4">
        <FileText size={36} className="text-primary flex-shrink-0" />
        <div>
          <h3 className="text-lg font-serif text-primary mb-0.5">{doc.title}</h3>
          <p className="text-xs text-text-secondary">{doc.description}</p>
          <p className="text-xs text-accent mt-1">{doc.type} - {doc.size}</p>
        </div>
      </div>
      <Button onClick={handleDownload} variant="outline" size="sm" className="btn-outline-primary group mt-3 sm:mt-0 w-full sm:w-auto">
        Download <Download size={16} className="ml-2 group-hover:animate-bounce" />
      </Button>
    </motion.div>
  );
};

const DocumentsPage = () => {
  return (
    <>
      <Helmet>
        <title>Documents & Resources - Southwest Virginia Chihuahua</title>
        <meta name="description" content="Access important documents, sample contracts, care guides, and other resources provided by Southwest Virginia Chihuahua for puppy owners and prospective buyers." />
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Page Header */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-accent/10 to-background">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay: 0.1}}>
              <FileText size={64} className="mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Documents & Resources</h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
                Find helpful documents and resources related to adopting and caring for a Southwest Virginia Chihuahua.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Documents List Section */}
        <section className="content-section">
          <div className="container mx-auto px-4 max-w-4xl">
            {documentsData.length > 0 ? (
              <div className="space-y-6">
                {documentsData.map((doc, index) => (
                  <DocumentCard key={doc.id} doc={doc} index={index} />
                ))}
              </div>
            ) : (
              <motion.div 
                className="text-center py-10 card"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
              >
                <FileText size={48} className="mx-auto mb-4 text-secondary" />
                <h3 className="text-xl font-serif text-primary mb-2">No Documents Available Yet</h3>
                <p className="text-text-secondary">Please check back soon, we are currently updating our resources.</p>
              </motion.div>
            )}
            
            <motion.div 
              className="mt-12 bg-secondary/10 p-6 rounded-lg flex items-start gap-4"
              initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{once:true}} transition={{duration:0.5, delay:0.3 + (documentsData.length * 0.1)}}
            >
              <ShieldCheck size={28} className="text-primary flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-primary text-lg">Please Note:</h4>
                <p className="text-text-secondary text-sm mt-1">
                  These documents are provided for informational purposes. Specific contract details may vary. Approved adopters will receive personalized documents through our client portal or directly via email.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default DocumentsPage;