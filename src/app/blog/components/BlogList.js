import React from 'react';
import Link from 'next/link';
import { blogPosts } from '../data';

export default function BlogList() {
  return (
    <div className="bg-[#FDFCF8] min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
            <h1 className="text-5xl md:text-6xl font-serif text-[#3F4238] mb-6">The Journal</h1>
            <div className="h-px w-20 bg-[#6B705C] mb-6"></div>
            <p className="text-slate-500 max-w-lg font-light leading-relaxed">
              Explorations on the intersection of high-performance, mental health, and the wisdom of the body.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`} className="group flex flex-col">
              <div className="relative overflow-hidden aspect-[4/5] rounded-4xl mb-6">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                     <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-[9px] uppercase tracking-[0.2em] text-[#3F4238] font-medium">
                        {post.category}
                     </span>
                </div>
              </div>
              
              <div className="flex flex-col flex-grow">
                <h2 className="text-2xl font-serif text-[#3F4238] mb-3 group-hover:text-[#6B705C] transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-slate-500 font-light text-sm leading-relaxed mb-4 flex-grow">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest">{post.date}</span>
                    <span className="text-xs text-[#6B705C] font-medium group-hover:translate-x-1 transition-transform">Read &rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}