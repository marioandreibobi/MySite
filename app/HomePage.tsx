import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex h-screen bg-black text-white">
      {/* LEFT SIDEBAR - Hidden on mobile, visible on md+ */}
      <aside className="hidden md:flex md:w-64 flex-col border-r border-gray-700 bg-black p-4 overflow-y-auto">
        {/* Logo */}
        <div className="mb-8 pb-4 border-b border-gray-700">
          <h1 className="text-2xl font-bold text-orange-500">MyBlog</h1>
          <p className="text-xs text-gray-400 mt-1">Your thoughts matter</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 space-y-3">
          <Link href="/" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-900 transition text-gray-100 border-l-2 border-transparent">
            <span className="text-lg">🏠</span>
            <span>Home</span>
          </Link>
          <Link href="/blog/chat" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-900 transition text-gray-100 border-l-2 border-transparent">
            <span className="text-lg">💬</span>
            <span>Chat</span>
          </Link>
          <Link href="/blog/profile" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-900 transition text-gray-100 border-l-2 border-transparent">
            <span className="text-lg">👤</span>
            <span>Profile</span>
          </Link>
        </nav>

        {/* Create Button */}
        <button className="w-full py-3 px-4 bg-orange-500 text-black font-bold rounded-lg hover:bg-orange-600 transition">
          ✍️ Create Post
        </button>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto border-r border-gray-700">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-black bg-opacity-95 border-b border-gray-700 px-6 py-4">
          <h1 className="text-3xl font-bold mb-2">Welcome to my blog</h1>
          <p className="text-gray-400 text-sm">Articles and interesting thoughts</p>
        </div>

        {/* Feed */}
        <div className="max-w-2xl mx-auto px-4 py-6">
          {/* Article Card 1 */}
          <article className="mb-8 pb-8 border-b border-gray-700 hover:bg-gray-900 hover:bg-opacity-50 p-4 rounded-lg transition cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center font-bold">C</div>
                <div>
                  <p className="font-bold text-white">Costi Developer</p>
                  <p className="text-xs text-gray-500">March 3, 2026</p>
                </div>
              </div>
              <button className="text-gray-500 hover:text-orange-500">⋯</button>
            </div>
            <h2 className="text-2xl font-bold mb-3 text-white">How to Become a Better Developer</h2>
            <p className="text-gray-300 mb-4 leading-relaxed">This is the content of my article. Here are some tips to improve your programming skills. Start with the basics, practice consistently, and never stop learning. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <div className="flex justify-between text-gray-500 text-sm">
              <div className="flex gap-4">
                <button className="hover:text-orange-500">❤️ Like</button>
                <button className="hover:text-orange-500">💬 Comment</button>
                <button className="hover:text-orange-500">↗️ Share</button>
              </div>
              <span className="text-orange-500 font-semibold">Read →</span>
            </div>
          </article>

          {/* Article Card 2 */}
          <article className="mb-8 pb-8 border-b border-gray-700 hover:bg-gray-900 hover:bg-opacity-50 p-4 rounded-lg transition cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center font-bold">C</div>
                <div>
                  <p className="font-bold text-white">Costi Developer</p>
                  <p className="text-xs text-gray-500">March 1, 2026</p>
                </div>
              </div>
              <button className="text-gray-500 hover:text-orange-500">⋯</button>
            </div>
            <h2 className="text-2xl font-bold mb-3 text-white">Next.js vs Gatsby - Complete Comparison</h2>
            <p className="text-gray-300 mb-4 leading-relaxed">A detailed article about these two popular frameworks. Which one should you choose for your project? Feature-by-feature comparison and use case analysis. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <div className="flex justify-between text-gray-500 text-sm">
              <div className="flex gap-4">
                <button className="hover:text-orange-500">❤️ Like</button>
                <button className="hover:text-orange-500">💬 Comment</button>
                <button className="hover:text-orange-500">↗️ Share</button>
              </div>
              <span className="text-orange-500 font-semibold">Read →</span>
            </div>
          </article>

          {/* Article Card 3 */}
          <article className="mb-8 pb-8 border-b border-gray-700 hover:bg-gray-900 hover:bg-opacity-50 p-4 rounded-lg transition cursor-pointer">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center font-bold">C</div>
                <div>
                  <p className="font-bold text-white">Costi Developer</p>
                  <p className="text-xs text-gray-500">February 28, 2026</p>
                </div>
              </div>
              <button className="text-gray-500 hover:text-orange-500">⋯</button>
            </div>
            <h2 className="text-2xl font-bold mb-3 text-white">Tailwind CSS Tips & Tricks</h2>
            <p className="text-gray-300 mb-4 leading-relaxed">Tips and tricks to maximize your productivity with Tailwind CSS. From utility classes to responsive design, we cover everything. Learn advanced techniques that professional developers use. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
            <div className="flex justify-between text-gray-500 text-sm">
              <div className="flex gap-4">
                <button className="hover:text-orange-500">❤️ Like</button>
                <button className="hover:text-orange-500">💬 Comment</button>
                <button className="hover:text-orange-500">↗️ Share</button>
              </div>
              <span className="text-orange-500 font-semibold">Citeste →</span>
            </div>
          </article>
        </div>
      </main>

      {/* RIGHT SIDEBAR - Hidden on mobile, visible on lg+ */}
      <aside className="hidden lg:flex lg:w-72 flex-col border-l border-gray-700 bg-black p-6 overflow-y-auto">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
            />
            <span className="absolute right-3 top-2.5 text-gray-500">🔍</span>
          </div>
        </div>

        {/* Login Widget */}
        <div className="mb-6 p-4 bg-gray-900 border border-gray-700 rounded-lg">
          <h3 className="font-bold text-white mb-3">Sign In</h3>
          <button className="w-full py-2 px-4 border border-gray-700 rounded-lg text-white hover:bg-gray-800 transition text-sm font-semibold mb-2">
            With Email
          </button>
          <button className="w-full py-2 px-4 bg-orange-500 text-black rounded-lg hover:bg-orange-600 transition text-sm font-semibold">
            Create Account
          </button>
        </div>

        {/* Recommendations */}
        <div className="mb-6">
          <h3 className="font-bold text-white mb-4 text-lg">Recommendations</h3>
          <div className="space-y-3">
            {/* Recommendation 1 */}
            <div className="p-3 bg-gray-900 border border-gray-700 rounded-lg hover:border-orange-500 transition cursor-pointer">
              <p className="font-semibold text-white text-sm mb-1">React Best Practices</p>
              <p className="text-xs text-gray-500">48 min read</p>
            </div>
            {/* Recommendation 2 */}
            <div className="p-3 bg-gray-900 border border-gray-700 rounded-lg hover:border-orange-500 transition cursor-pointer">
              <p className="font-semibold text-white text-sm mb-1">JavaScript Async/Await</p>
              <p className="text-xs text-gray-500">32 min read</p>
            </div>
            {/* Recommendation 3 */}
            <div className="p-3 bg-gray-900 border border-gray-700 rounded-lg hover:border-orange-500 transition cursor-pointer">
              <p className="font-semibold text-white text-sm mb-1">Web Performance Tips</p>
              <p className="text-xs text-gray-500">25 min read</p>
            </div>
          </div>
        </div>

        {/* Popular Tags */}
        <div>
          <h3 className="font-bold text-white mb-3 text-lg">Popular Tags</h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-gray-900 border border-orange-500 border-opacity-50 rounded-full text-orange-500 text-xs hover:border-opacity-100 cursor-pointer">#React</span>
            <span className="px-3 py-1 bg-gray-900 border border-gray-700 rounded-full text-gray-400 text-xs hover:border-orange-500 cursor-pointer">#JavaScript</span>
            <span className="px-3 py-1 bg-gray-900 border border-gray-700 rounded-full text-gray-400 text-xs hover:border-orange-500 cursor-pointer">#WebDev</span>
            <span className="px-3 py-1 bg-gray-900 border border-gray-700 rounded-full text-gray-400 text-xs hover:border-orange-500 cursor-pointer">#NextJS</span>
            <span className="px-3 py-1 bg-gray-900 border border-gray-700 rounded-full text-gray-400 text-xs hover:border-orange-500 cursor-pointer">#Tailwind</span>
            <span className="px-3 py-1 bg-gray-900 border border-gray-700 rounded-full text-gray-400 text-xs hover:border-orange-500 cursor-pointer">#CSS</span>
          </div>
        </div>
      </aside>
    </div>
  );
}
