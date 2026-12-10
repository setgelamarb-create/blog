"use client";

import { useState } from "react";

const ALL_BLOG_POSTS = [
  {
    id: 1,
    title: "Bill Walsh leadership lessons",
    date: "Sunday, 1 Jan 2023",
    excerpt:
      "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
    image:
      "https://images.unsplash.com/photo-1569510968950-87d17be37521?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    tags: [
      { label: "Leadership", style: "bg-purple-950 text-purple-300" },
      { label: "Management", style: "bg-blue-950 text-blue-300" },
    ],
  },
  {
    id: 2,
    title: "PM mental models",
    date: "Sunday, 1 Jan 2023",
    excerpt:
      "Mental models are simple expressions of complex processes or relationships.",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900&auto=format&fit=crop&q=60",
    tags: [
      { label: "Product", style: "bg-indigo-950 text-indigo-300" },
      { label: "Frameworks", style: "bg-pink-950 text-pink-300" },
    ],
  },
  {
    id: 3,
    title: "What is Wireframing?",
    date: "Sunday, 1 Jan 2023",
    excerpt:
      "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
    image:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=900&auto=format&fit=crop&q=60",
    tags: [
      { label: "Design", style: "bg-sky-950 text-sky-300" },
      { label: "Research", style: "bg-emerald-950 text-emerald-300" },
    ],
  },
  {
    id: 4,
    title: "How collaboration makes us better designers",
    date: "Sunday, 1 Jan 2023",
    excerpt:
      "Collaboration can make our teams stronger, and our individual designs better.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&auto=format&fit=crop&q=60",
    tags: [
      { label: "Design", style: "bg-rose-950 text-rose-300" },
      { label: "Teamwork", style: "bg-amber-950 text-amber-300" },
    ],
  },
  {
    id: 5,
    title: "Our top 10 Javascript frameworks to use",
    date: "Sunday, 1 Jan 2023",
    excerpt:
      "JavaScript frameworks make development easy with extensive features and functionalities.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&auto=format&fit=crop&q=60",
    tags: [
      { label: "Software Development", style: "bg-teal-950 text-teal-300" },
      { label: "Tools", style: "bg-cyan-950 text-cyan-300" },
    ],
  },
  {
    id: 6,
    title: "Podcast: Creating a better CX Community",
    date: "Sunday, 1 Jan 2023",
    excerpt:
      "Starting a community doesn't need to be complicated, but how do you get started?",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=900&auto=format&fit=crop&q=60",
    tags: [
      { label: "Podcasts", style: "bg-violet-950 text-violet-300" },
      { label: "Community", style: "bg-fuchsia-950 text-fuchsia-300" },
    ],
  },
  {
    id: 7,
    title: "Building design systems that scale",
    date: "Monday, 2 Jan 2023",
    excerpt:
      "How consistent tokens, reusable components, and clear documentation speed up product teams.",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=900&auto=format&fit=crop&q=60",
    tags: [
      { label: "Design Systems", style: "bg-indigo-950 text-indigo-300" },
      { label: "UI", style: "bg-sky-950 text-sky-300" },
    ],
  },
  {
    id: 8,
    title: "Improving frontend performance in React",
    date: "Tuesday, 3 Jan 2023",
    excerpt:
      "Practical ways to reduce bundle size, avoid unnecessary re-renders, and keep pages fast.",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=900&auto=format&fit=crop&q=60",
    tags: [
      { label: "React", style: "bg-blue-950 text-blue-300" },
      { label: "Performance", style: "bg-emerald-950 text-emerald-300" },
    ],
  },
  {
    id: 9,
    title: "Writing clear technical documentation",
    date: "Wednesday, 4 Jan 2023",
    excerpt:
      "Good docs save hours of debugging and make onboarding smooth for new contributors.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900&auto=format&fit=crop&q=60",
    tags: [
      { label: "Docs", style: "bg-purple-950 text-purple-300" },
      { label: "Workflow", style: "bg-rose-950 text-rose-300" },
    ],
  },
  {
    id: 10,
    title: "Designing intuitive mobile experiences",
    date: "Thursday, 5 Jan 2023",
    excerpt:
      "Key patterns for touch targets, clear hierarchy, and responsive layouts on small screens.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&auto=format&fit=crop&q=60",
    tags: [
      { label: "Mobile", style: "bg-cyan-950 text-cyan-300" },
      { label: "UX", style: "bg-amber-950 text-amber-300" },
    ],
  },
];

const POSTS_PER_PAGE = 6;
const PAGE_NUMBERS = [1, 2, 3, "...", 8, 9, 10];

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1);

  // Одоогийн хуудсанд харагдах нийтлэлүүдийг тооцоолох
  const startIndex = ((currentPage - 1) * POSTS_PER_PAGE) % ALL_BLOG_POSTS.length;
  const visiblePosts = Array.from({ length: POSTS_PER_PAGE }, (_, idx) => {
    return ALL_BLOG_POSTS[(startIndex + idx) % ALL_BLOG_POSTS.length];
  });

  const handlePageSelect = (pageNum) => {
    setCurrentPage(pageNum);
  };

  const handlePrev = () => {
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : 10));
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev < 10 ? prev + 1 : 1));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      {/* Том гарчиг */}
      <h1 className="text-5xl sm:text-6xl md:text-9xl font-black tracking-tight border-y border-gray-800 py-10 sm:py-12 mb-16 text-center break-words">
        THE BLOG
      </h1>

      {/* Recent Blog Posts Section */}
      <section className="mb-16">
        <h2 className="text-xl font-bold mb-8">Recent blog posts</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Зүүн талын том пост */}
          <div className="lg:col-span-2 flex flex-col gap-4 min-w-0">
            <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1580687279640-6dcab74f99ec?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                alt="UX review presentations"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs text-indigo-400 font-semibold">
              Sunday, 1 Jan 2023
            </span>
            <h3 className="text-2xl font-bold hover:underline cursor-pointer flex justify-between items-start gap-2">
              <span>UX review presentations</span>
              <span className="shrink-0">↗</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              How do you create compelling presentations that wow your colleagues
              and impress your managers?
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-3 py-1 bg-pink-950 text-pink-300 text-xs rounded-full">
                Design
              </span>
              <span className="px-3 py-1 bg-purple-950 text-purple-300 text-xs rounded-full">
                Research
              </span>
              <span className="px-3 py-1 bg-rose-950 text-rose-300 text-xs rounded-full">
                Presentation
              </span>
            </div>
          </div>

          {/* Баруун талын жижиг постууд */}
          <div className="flex flex-col gap-8 min-w-0">
            <div className="flex flex-col gap-2 min-w-0">
              <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1622126128210-9eed44cfde29?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                  alt="Migrating to Linear"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs text-indigo-400 font-semibold">
                Sunday, 1 Jan 2023
              </span>
              <h4 className="font-bold hover:underline cursor-pointer flex justify-between items-start gap-2">
                <span>Migrating to Linear 101</span>
                <span className="shrink-0">↗</span>
              </h4>
              <p className="text-gray-400 text-xs">
                Linear helps streamline software projects, sprints, tasks, and
                bug tracking.
              </p>
              <div className="flex flex-wrap gap-2 mt-1">
                <span className="px-2 py-0.5 bg-sky-950 text-sky-300 text-[10px] rounded-full">
                  Design
                </span>
                <span className="px-2 py-0.5 bg-blue-950 text-blue-300 text-[10px] rounded-full">
                  Research
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 min-w-0">
              <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&auto=format&fit=crop&q=60"
                  alt="Building your API Stack"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs text-indigo-400 font-semibold">
                Sunday, 1 Jan 2023
              </span>
              <h4 className="font-bold hover:underline cursor-pointer flex justify-between items-start gap-2">
                <span>Building your API Stack</span>
                <span className="shrink-0">↗</span>
              </h4>
              <p className="text-gray-400 text-xs">
                The rise of RESTful APIs has been met by a rise in tools for
                creating, testing, and managing...
              </p>
              <div className="flex flex-wrap gap-2 mt-1">
                <span className="px-2 py-0.5 bg-teal-950 text-teal-300 text-[10px] rounded-full">
                  Design
                </span>
                <span className="px-2 py-0.5 bg-indigo-950 text-indigo-300 text-[10px] rounded-full">
                  Research
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Хэвтээ онцлох пост */}
        <div className="flex flex-col md:flex-row gap-6 bg-transparent border border-transparent items-center mb-8">
          <div className="w-full md:w-1/2 aspect-video bg-gray-800 rounded-lg overflow-hidden shrink-0">
            <img
              src="https://images.unsplash.com/photo-1723404494706-453cedf43189?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Grid system"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-2 w-full md:w-1/2 min-w-0">
            <span className="text-xs text-indigo-400 font-semibold">
              Sunday, 1 Jan 2023
            </span>
            <h3 className="text-xl font-bold hover:underline cursor-pointer flex justify-between items-start gap-2">
              <span>Grid system for better Design User Interface</span>
              <span className="shrink-0">↗</span>
            </h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              A grid system is a design tool used to arrange content on a
              webpage. It is a series of vertical and horizontal lines that
              create a matrix of intersecting points...
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-0.5 bg-pink-950 text-pink-300 text-[10px] rounded-full">
                Design
              </span>
              <span className="px-2 py-0.5 bg-purple-950 text-purple-300 text-[10px] rounded-full">
                Interface
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* All Blog Posts Grid */}
      <section className="mb-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold">All blog posts</h2>
          <span className="text-xs text-gray-400">Page {currentPage} of 10</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visiblePosts.map((post) => (
            <div key={post.id} className="flex flex-col gap-3 min-w-0">
              <div className="w-full aspect-video bg-gray-800 rounded-lg overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xs text-indigo-400 font-semibold">
                {post.date}
              </span>
              <h3 className="font-bold text-lg hover:underline cursor-pointer flex justify-between items-start gap-2">
                <span>{post.title}</span>
                <span className="shrink-0">↗</span>
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                {post.excerpt}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={`px-2 py-0.5 text-[10px] rounded-full ${tag.style}`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Ажилладаг Pagination */}
        <div className="flex flex-wrap justify-between items-center gap-4 border-t border-gray-800 mt-12 pt-6">
          <button
            type="button"
            onClick={handlePrev}
            className="text-sm font-semibold text-gray-400 hover:text-white cursor-pointer"
          >
            &larr; Previous
          </button>

          <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-sm font-semibold">
            {PAGE_NUMBERS.map((num, index) =>
              num === "..." ? (
                <span key={`dots-${index}`} className="px-2 py-1 text-gray-600">
                  ...
                </span>
              ) : (
                <button
                  key={num}
                  type="button"
                  onClick={() => handlePageSelect(num)}
                  className={`px-3 py-1 rounded cursor-pointer transition ${
                    currentPage === num
                      ? "bg-indigo-600 text-white"
                      : "hover:bg-gray-800 text-gray-300"
                  }`}
                >
                  {num}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="text-sm font-semibold text-gray-300 hover:text-white cursor-pointer"
          >
            Next &rarr;
          </button>
        </div>
      </section>
    </div>
  );
}