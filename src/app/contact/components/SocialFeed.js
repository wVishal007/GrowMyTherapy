import React from 'react';

const SocialFeed = () => {
  const images = [
    { id: 1, url: 'https://images.unsplash.com/photo-1519187903022-c0055ec4036a?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 2, url: 'https://images.unsplash.com/photo-1518882496191-511e15d01a58?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YnJpZ2h0fGVufDB8fDB8fHww' },
    { id: 3, url: 'https://images.unsplash.com/photo-1518949396226-d2cd9ab6889e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJyaWdodHxlbnwwfHwwfHx8MA%3D%3D' },
    { id: 4, url: 'https://images.unsplash.com/photo-1617261519454-90687d679e26?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJyaWdodHxlbnwwfHwwfHx8MA%3D%3D' },
  ];

  return (
    /* Added 'relative' and 'block' to ensure it pushes the footer down */
    <section className="relative block bg-[#fdfcfb] py-20 px-6 clear-both">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-serif text-[#1a2e1a] mb-2">Find me on social.</h2>
            <p className="text-[#4a5d4a] font-medium">@drmayareynolds</p>
          </div>
          <button className="hidden md:block border-b border-[#1a2e1a] pb-1 text-sm uppercase tracking-widest hover:text-stone-500 transition-colors">
            Follow Instagram
          </button>
        </div>

        {/* The grid is the most common culprit; ensure it has a defined height via its content */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.id} className="aspect-square overflow-hidden bg-stone-100 rounded-sm group relative">
              <img 
                src={img.url} 
                alt="Social post" 
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialFeed;