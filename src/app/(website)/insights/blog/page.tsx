"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import ServiceCtaBanner from "@/components/ServiceCtaBanner";
import { blogPostsData } from "@/data/blogsData";
import { Sparkles, ArrowRight, Search as SearchIcon, Clock, Calendar, User } from "lucide-react";

export default function BlogsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Insights");

  const categories = [
    "All Insights",
    "Digital Marketing",
    "Web Development",
    "SEO & Search",
    "Mobile & AI"
  ];

  const featuredPost = blogPostsData.find((p) => p.isFeatured) || blogPostsData[0];

  const filteredPosts = blogPostsData.filter((post) => {
    const matchesCategory = selectedCategory === "All Insights" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/20 font-sans text-slate-800 lg:pr-[80px]">
      <Header />

      <main className="flex-grow">
        {/* HERO HEADER */}
        <section className="relative overflow-hidden bg-white border-b border-slate-100 pt-28 pb-6 sm:py-8">
          <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-6 w-full relative z-10 space-y-3.5 text-center">
            <ScrollReveal direction="up">
              <div className="space-y-2 max-w-3xl mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-pink-50 border border-pink-100 text-[10px] font-mono font-bold text-pink-600 uppercase tracking-widest">
                  <Sparkles className="w-3 h-3 text-pink-500" />
                  Digital Raiz Engineering & Growth Journal
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 leading-tight">
                  Articles, Insights &{" "}
                  <span className="bg-gradient-to-r from-pink-500 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
                    Growth Playbooks
                  </span>
                </h1>
                <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed max-w-2xl mx-auto">
                  Welcome to the Digital Raiz Blog, where we share practical
                  insights, ideas and perspectives on the technologies shaping
                  modern businesses. We publish new content regularly covering
                  digital marketing, SEO, social media, website development,
                  mobile app development, artificial intelligence, software, emerging
                  technologies and digital business trends.
                </p>
              </div>
            </ScrollReveal>

            {/* SEARCH BAR & CATEGORY FILTERS */}
            <ScrollReveal direction="up" delay={100}>
              <div className="max-w-2xl mx-auto space-y-3">
                <div className="relative">
                  <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search articles by keyword, topic, or tag..."
                    className="w-full bg-white border border-slate-200/90 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-pink-500 focus:bg-white transition-all shadow-2xs"
                  />
                </div>

                <div className="flex flex-wrap justify-center items-center gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${selectedCategory === cat
                        ? "bg-gradient-to-r from-pink-500 via-violet-600 to-indigo-600 text-white shadow-sm shadow-pink-500/20 scale-105"
                        : "bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/90"
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* FEATURED POST BANNER */}
        {!searchQuery && selectedCategory === "All Insights" && (
          <section className="py-5 sm:py-6 bg-white border-b border-slate-100">
            <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-6">
              <ScrollReveal direction="up">
                <Link
                  href={`/insights/blog/${featuredPost.slug}`}
                  className="group block bg-gradient-to-br from-slate-50/90 via-white to-pink-50/30 border border-slate-200/90 hover:border-pink-300 rounded-2xl transition-all duration-300 hover:shadow-xl cursor-pointer relative overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-6 relative w-full h-64 sm:h-80 lg:h-full min-h-[260px] sm:min-h-[320px] overflow-hidden bg-slate-100">
                      <img
                        src={featuredPost.img}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                      />
                      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-slate-900/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-md">
                        Featured Publication
                      </div>
                      <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-mono font-bold text-white flex items-center gap-1 shadow-md">
                        <Clock className="w-3.5 h-3.5 text-pink-400" />
                        {featuredPost.readTime}
                      </div>
                    </div>

                    <div className="lg:col-span-6 p-5 sm:p-7 lg:p-8 flex flex-col justify-between space-y-4">
                      <div className="space-y-3.5">
                        <div className="flex items-center gap-3 text-xs font-mono font-bold text-pink-600">
                          <span className="bg-pink-50 border border-pink-100 px-2.5 py-0.5 rounded-full uppercase text-[10px]">{featuredPost.category}</span>
                          <span className="text-slate-400 text-[11px]">{featuredPost.date}</span>
                        </div>

                        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#1e1b4b] group-hover:text-pink-600 transition-colors leading-snug">
                          {featuredPost.title}
                        </h2>

                        <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed line-clamp-3">
                          {featuredPost.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 flex items-center justify-between border-t border-slate-200/60 mt-auto">
                        <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-pink-500" />
                          <span>{featuredPost.author.name}</span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-pink-600 group-hover:translate-x-1 transition-transform">
                          <span>Read Full Story</span>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            </div>
          </section>
        )}

        {/* ALL POSTS GRID */}
        <section className="py-4 sm:py-6 bg-white">
          <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h2 className="text-base font-bold uppercase tracking-tight text-[#1e1b4b]">
                {selectedCategory} ({filteredPosts.length})
              </h2>
              {searchQuery && (
                <span className="text-xs text-slate-500 font-medium">
                  Showing results for &ldquo;<span className="font-bold text-slate-800">{searchQuery}</span>&rdquo;
                </span>
              )}
            </div>

            {filteredPosts.length === 0 ? (
              <div className="py-6 text-center space-y-2.5">
                <p className="text-slate-500 text-xs sm:text-sm font-medium">No articles matched your filter or search criteria.</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All Insights");
                  }}
                  className="px-4 py-2 rounded-xl bg-pink-50 text-pink-600 border border-pink-100 text-xs font-bold uppercase tracking-wider hover:bg-pink-100 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {filteredPosts.map((post, idx) => (
                  <ScrollReveal key={post.id} delay={(idx % 3) * 60} direction="up" className="h-full">
                    <Link
                      href={`/insights/blog/${post.slug}`}
                      className="group block bg-white border border-slate-200/90 hover:border-pink-300 rounded-2xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full flex flex-col justify-between cursor-pointer relative overflow-hidden"
                    >
                      <div>
                        {/* Card Thumbnail */}
                        <div className="w-full h-36 sm:h-40 overflow-hidden bg-slate-50 relative">
                          <img
                            src={post.img}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 pointer-events-none"
                          />
                          <div className="absolute top-2.5 left-2.5 bg-white/90 backdrop-blur-md px-2 py-0.5 rounded-full text-[9px] font-mono font-bold text-pink-600 border border-pink-100 uppercase tracking-wider">
                            {post.category}
                          </div>
                          <div className="absolute bottom-2.5 right-2.5 bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded-full text-[9px] font-mono font-bold text-white flex items-center gap-1">
                            <Clock className="w-3 h-3 text-pink-400" />
                            {post.readTime}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="p-3.5 sm:p-4 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 font-bold">
                            <Calendar className="w-3 h-3" />
                            <span>{post.date}</span>
                          </div>

                          <h3 className="text-sm sm:text-base font-bold text-[#1e1b4b] group-hover:text-pink-600 transition-colors tracking-tight leading-snug line-clamp-2">
                            {post.title}
                          </h3>

                          <p className="text-slate-600 text-xs font-normal leading-relaxed line-clamp-2">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>

                      {/* Bottom Author & CTA */}
                      <div className="px-3.5 sm:px-4 pb-3.5 sm:pb-4 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-pink-500" />
                          {post.author.name}
                        </span>

                        <span className="w-6 h-6 rounded-full bg-pink-50 text-pink-600 border border-pink-100 flex items-center justify-center group-hover:bg-pink-600 group-hover:text-white transition-all">
                          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </Link>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA FOOTER BANNER */}
        <ServiceCtaBanner
          badge="Digital Transformation & Growth"
          title="Ready to Implement These Growth Strategies?"
          description="Connect with Digital Raiz engineers and digital strategists to design a tailored website, mobile application, or digital marketing framework in Hyderabad."
          buttonText="Start Your Project Consultation"
          buttonHref="/contact"
        />

      </main>

      <Footer />
    </div>
  );
}
