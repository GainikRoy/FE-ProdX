import React from 'react';
import SectionWrapper from './SectionWrapper';
import { BUSINESS_MODEL } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const BusinessModel: React.FC = () => {
  return (
    <SectionWrapper id="model" variant="light">
      <div className="text-center max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tighter text-primary">Business Model</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {BUSINESS_MODEL.map((item, idx) => (
            <div key={idx} className="group p-8 border border-primary/10 rounded-xl hover:bg-primary hover:text-secondary transition-all duration-300 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                 <CheckCircle2 size={64} />
               </div>
               <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
               <p className="text-lg opacity-80">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default BusinessModel;
