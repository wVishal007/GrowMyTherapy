import React from 'react';
import Link from 'next/link';
import { blogPosts } from '../data';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import LastSection from '@/sections/LastSection';

export default async function BlogPost({ params }) {
    const { id } = await params;
    const post = blogPosts.find((p) => p.id === id);

    if (!post) notFound();

    return (
        <>
            <Header/>
            <article className="bg-[#FDFCF8] min-h-screen pb-24">
                
                {/* 1. Cinematic Wide Hero Section */}
                <div className="relative w-full md:px-50 h-[70vh] md:h-[80vh] overflow-hidden mb-16 md:mb-24">
                    <img 
                      src={post.image} 
                      className="w-full h-full object-cover brightness-90 transform scale-105 transition-transform duration-1000 ease-out" 
                      alt={post.title} 
                    />
                    {/* Soft gradient overlay for text readability if needed */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>

                <div className="max-w-5xl mx-auto px-6">
                    
                    {/* 2. Floating Breadcrumb */}
                    <Link href="/blog" className="group text-[10px] uppercase tracking-[0.3em] text-[#6B705C] mb-16 inline-flex items-center transition-all hover:text-[#3F4238]">
                        <span className="mr-3 text-lg transition-transform group-hover:-translate-x-2">←</span> 
                        Back to Journal
                    </Link>

                    <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
                        
                        {/* 3. Left Sidebar (Meta Info) */}
                        <aside className="md:w-1/4 order-2 md:order-1 border-t md:border-t-0 border-slate-200 pt-8 md:pt-0">
                            <div className="sticky top-32 space-y-8">
                                <div>
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-2">Category</p>
                                    <p className="text-sm font-medium text-[#6B705C]">{post.category}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-2">Published</p>
                                    <p className="text-sm font-medium text-[#3F4238]">{post.date}</p>
                                </div>
                                <div className="pt-8">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-4">Share</p>
                                    <div className="flex gap-4 grayscale opacity-50 hover:opacity-100 transition-opacity">
                                        {/* Icons would go here */}
                                        <div className="w-4 h-4 bg-slate-400 rounded-full cursor-pointer"></div>
                                        <div className="w-4 h-4 bg-slate-400 rounded-full cursor-pointer"></div>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* 4. Main Content Area */}
                        <div className="md:w-3/4 order-1 md:order-2">
                            <header className="mb-12">
                                <h1 className="text-4xl md:text-6xl font-serif text-[#3F4238] leading-[1.1] mb-8">
                                    {post.title}
                                </h1>
                                <p className="text-2xl md:text-3xl font-serif italic text-[#6B705C]/80 leading-relaxed font-light">
                                    {post.excerpt}
                                </p>
                            </header>

                            <div className="prose prose-slate prose-xl font-light text-slate-700 leading-relaxed max-w-none">
                                <div className="h-px w-24 bg-[#6B705C] mb-12 opacity-30"></div>
                                <div className="whitespace-pre-line space-y-8">
                                   {post.content}
                                </div>
                            </div>

                            {/* 5. Modern Minimal CTA */}
                            <div className="mt-24 p-12 bg-white border border-[#F4F1EA] shadow-sm rounded-sm text-center">
                                <span className="text-[10px] uppercase tracking-[0.3em] text-[#6B705C] block mb-4">Private Practice</span>
                                <h4 className="font-serif text-3xl text-[#3F4238] mb-6">Healing is a collaborative journey.</h4>
                                <p className="text-slate-500 max-w-md mx-auto mb-10 font-light">
                                    If these words resonate, Dr. Reynolds is currently accepting new clients for in-person therapy in Santa Monica.
                                </p>
                                <button className="inline-block border border-[#6B705C] text-[#6B705C] px-10 py-4 text-[10px] uppercase tracking-[0.2em] hover:bg-[#6B705C] hover:text-white transition-all duration-500">
                                    Schedule a Consultation
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </article>
            <LastSection />
        </>
    );
}