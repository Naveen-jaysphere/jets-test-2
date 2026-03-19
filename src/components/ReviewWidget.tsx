import React from 'react';

export const ReviewWidget: React.FC = () => {
  return (
    <section className="pt-16 pb-0 bg-soft-teal/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/40 blur-3xl rounded-full"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-5xl font-bold text-[#2B525F] mb-4">Customer Reviews</h2>
          <p className="text-xl text-gray-600">See what our satisfied customers in Richmond are saying about our work.</p>
        </div>
        <div className="w-full min-h-[400px]">
          <iframe 
            className='lc_reviews_widget' 
            src='https://reputationhub.site/reputation/widgets/review_widget/YWfVYzUiOZwlfqlBB4Wu' 
            frameBorder='0' 
            scrolling='no' 
            style={{ minWidth: '100%', width: '100%', height: '550px' }}
            title="Customer Reviews"
          />
        </div>
      </div>
    </section>
  );
};
