import React from 'react';
import SectionWrapper from './SectionWrapper';
import { MARKET_STATS } from '../constants';
import { PieChart, Globe, Target, TrendingUp } from 'lucide-react';

const Market: React.FC = () => {
  return (
    <SectionWrapper id="market" variant="dark">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">Market <br/> Opportunity</h2>
          <p className="text-xl text-secondary/80 mb-8 font-light">
            The global startup ecosystem is growing rapidly. We position ourselves to capture the demand for high-quality, efficient MVP development.
          </p>
          <div className="flex items-center gap-4 text-2xl font-bold border-l-4 border-secondary pl-6 py-2">
            <TrendingUp size={32} />
            <span>15% CAGR projected growth</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {MARKET_STATS.map((stat, idx) => (
            <div key={idx} className="bg-secondary/10 backdrop-blur-sm p-6 rounded-lg border border-secondary/20 hover:border-secondary transition-colors">
              <div className="text-sm text-secondary/60 uppercase tracking-widest mb-2">{stat.label}</div>
              <div className="text-3xl md:text-4xl font-bold text-secondary mb-1">{stat.value}</div>
              {stat.sub && <div className="text-xs text-secondary/50">{stat.sub}</div>}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Market;
