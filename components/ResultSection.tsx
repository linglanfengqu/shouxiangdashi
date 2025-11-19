import React from 'react';

interface ResultSectionProps {
  title: string;
  children: React.ReactNode;
  delay?: number;
  icon?: React.ReactNode;
}

const ResultSection: React.FC<ResultSectionProps> = ({ title, children, delay = 0, icon }) => {
  return (
    <div 
      className="mb-12 opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
    >
      <div className="flex items-center mb-6 border-b border-stone-300 pb-2">
         {icon && <span className="mr-3 text-stone-600">{icon}</span>}
         <h2 className="text-2xl md:text-3xl font-cinzel text-stone-800">{title}</h2>
      </div>
      <div className="text-stone-700 leading-loose font-serif text-lg">
        {children}
      </div>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ResultSection;