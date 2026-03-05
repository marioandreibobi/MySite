'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('posts');
  const [isEditing, setIsEditing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  // Mock user data
  const user = {
    name: 'Costi Developer',
    username: '@costideveloper',
    bio: 'Full-stack developer passionate about web technologies. Building amazing digital experiences.',
    location: 'Bucharest, Romania',
    website: 'https://costideveloper.com',
    joinDate: 'Joined March 2024',
    profileImage: '👨‍💻',
    coverImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    stats: {
      posts: 24,
      followers: 1240,
      following: 356,
      likes: 5840,
    },
  };

  // Mock articles data
  const articles = [
    {
      id: 1,
      title: 'How to Become a Better Developer',
      excerpt: 'Tips and tricks to improve your programming skills...',
      date: 'March 3, 2026',
      likes: 245,
      comments: 32,
    },
    {
      id: 2,
      title: 'Next.js vs Gatsby - Complete Comparison',
      excerpt: 'A detailed comparison of these two popular frameworks...',
      date: 'March 1, 2026',
      likes: 189,
      comments: 28,
    },
    {
      id: 3,
      title: 'Tailwind CSS Tips & Tricks',
      excerpt: 'Advanced techniques to maximize productivity...',
      date: 'February 28, 2026',
      likes: 312,
      comments: 45,
    },
    {
      id: 4,
      title: 'React Hooks Deep Dive',
      excerpt: 'Understanding useState, useEffect, and custom hooks...',
      date: 'February 25, 2026',
      likes: 278,
      comments: 52,
    },
  ];

  const savedArticles = articles.slice(0, 2);
  const likedArticles = articles.slice(1, 3);

  const activityHistory = [
    { action: 'Liked article', article: 'How to Learn React', date: 'March 2, 2026' },
    { action: 'Posted article', article: 'Tailwind CSS Tips & Tricks', date: 'February 28, 2026' },
    { action: 'Followed user', user: 'Jane Developer', date: 'February 25, 2026' },
    { action: 'Commented on', article: 'Next.js vs Gatsby', date: 'February 20, 2026' },
  ];

  return (
    <div className="flex h-screen bg-black text-white">
      {/* LEFT SIDEBAR - Hidden on mobile, visible on md+ */}
      <aside className="hidden md:flex md:w-64 flex-col border-r border-gray-700 bg-black p-4 overflow-y-auto">
        <div className="mb-8 pb-4 border-b border-gray-700">
          <h1 className="text-2xl font-bold text-orange-500">MyBlog</h1>
          <p className="text-xs text-gray-400 mt-1">Your thoughts matter</p>
        </div>

        <nav className="flex-1 space-y-3">
          <Link href="/" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-900 transition text-gray-100 border-l-2 border-transparent">
            <span className="text-lg">🏠</span>
            <span>Home</span>
          </Link>
          <Link href="/blog/chat" className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-900 transition text-gray-100 border-l-2 border-transparent">
            <span className="text-lg">💬</span>
            <span>Chat</span>
          </Link>
          <Link href="/blog/profile" className="flex items-center gap-3 px-4 py-2 rounded-lg bg-gray-900 transition text-orange-500 font-semibold border-l-2 border-orange-500">
            <span className="text-lg">👤</span>
            <span>Profile</span>
          </Link>
        </nav>

        <button className="w-full py-3 px-4 bg-orange-500 text-black font-bold rounded-lg hover:bg-orange-600 transition">
          ✍️ Create Post
        </button>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto border-r border-gray-700">
        {/* Cover Image */}
        <div className="h-48 bg-gradient-to-r from-orange-500 to-orange-600 relative">
          <button className="absolute top-4 right-4 bg-black bg-opacity-50 hover:bg-opacity-70 px-3 py-1 rounded-full text-sm transition">
            Change Cover
          </button>
        </div>

        {/* Profile Header */}
        <div className="px-6 pb-6">
          <div className="flex flex-col md:flex-row md:items-end md:gap-6 -mt-24 relative z-10 mb-6">
            {/* Profile Picture */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-6xl border-4 border-black shadow-lg cursor-pointer hover:opacity-80 transition">
                {user.profileImage}
              </div>
              <button className="absolute bottom-0 right-0 bg-orange-500 hover:bg-orange-600 rounded-full p-2 text-white">
                📷
              </button>
            </div>

            {/* Profile Info */}
            <div className="flex-1 mt-4 md:mt-0">
              <h1 className="text-4xl font-bold text-white mb-1">{user.name}</h1>
              <p className="text-xl text-gray-400 mb-3">{user.username}</p>
              <p className="text-gray-300 mb-4">{user.bio}</p>

              <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                <div className="flex items-center gap-1">
                  <span>📍</span>
                  <span>{user.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>🔗</span>
                  <a href="#" className="text-orange-500 hover:underline">costideveloper.com</a>
                </div>
                <div className="flex items-center gap-1">
                  <span>📅</span>
                  <span>{user.joinDate}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setIsEditing(!isEditing)}
                  className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-lg font-semibold transition"
                >
                  {isEditing ? 'Cancel' : 'Edit Profile'}
                </button>
                <button 
                  onClick={() => setShowSettings(!showSettings)}
                  className="border border-gray-700 hover:border-orange-500 px-6 py-2 rounded-lg font-semibold transition"
                >
                  ⚙️ Settings
                </button>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 p-4 bg-gray-900 rounded-lg">
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-500">{user.stats.posts}</p>
              <p className="text-gray-400 text-sm">Posts</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-500">{user.stats.followers}</p>
              <p className="text-gray-400 text-sm">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-500">{user.stats.following}</p>
              <p className="text-gray-400 text-sm">Following</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-500">{user.stats.likes}</p>
              <p className="text-gray-400 text-sm">Likes</p>
            </div>
          </div>

          {/* Edit Profile Form */}
          {isEditing && (
            <div className="mt-6 p-4 bg-gray-900 rounded-lg border border-gray-700">
              <h2 className="text-2xl font-bold mb-4">Edit Profile</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Display Name</label>
                  <input 
                    type="text" 
                    defaultValue={user.name}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Bio</label>
                  <textarea 
                    defaultValue={user.bio}
                    rows={3}
                    className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Location</label>
                    <input 
                      type="text" 
                      defaultValue={user.location}
                      className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Website</label>
                    <input 
                      type="url" 
                      defaultValue={user.website}
                      className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>
                <button className="w-full bg-orange-500 hover:bg-orange-600 py-2 rounded-lg font-semibold transition">
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Settings Panel */}
          {showSettings && (
            <div className="mt-6 p-4 bg-gray-900 rounded-lg border border-gray-700 space-y-4">
              <h2 className="text-2xl font-bold mb-4">Account Settings</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-black rounded-lg">
                  <div>
                    <p className="font-semibold">Change Password</p>
                    <p className="text-sm text-gray-400">Update your password regularly</p>
                  </div>
                  <button className="text-orange-500 hover:text-orange-400">→</button>
                </div>

                <div className="flex justify-between items-center p-3 bg-black rounded-lg">
                  <div>
                    <p className="font-semibold">Email Notifications</p>
                    <p className="text-sm text-gray-400">Manage notification preferences</p>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 cursor-pointer" />
                </div>

                <div className="flex justify-between items-center p-3 bg-black rounded-lg">
                  <div>
                    <p className="font-semibold">Dark Theme</p>
                    <p className="text-sm text-gray-400">Currently enabled</p>
                  </div>
                  <div className="bg-orange-500 rounded-full w-10 h-6 flex items-center px-1 cursor-pointer">
                    <div className="bg-white rounded-full w-4 h-4 ml-auto"></div>
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 bg-black rounded-lg">
                  <div>
                    <p className="font-semibold">Private Account</p>
                    <p className="text-sm text-gray-400">Only approved followers can see posts</p>
                  </div>
                  <input type="checkbox" className="w-5 h-5 cursor-pointer" />
                </div>

                <div className="flex justify-between items-center p-3 bg-red-900 bg-opacity-30 border border-red-600 rounded-lg hover:bg-opacity-50 transition cursor-pointer">
                  <div>
                    <p className="font-semibold text-red-400">Delete Account</p>
                    <p className="text-sm text-gray-400">Permanently remove your account</p>
                  </div>
                  <span className="text-red-400">⚠️</span>
                </div>
              </div>
            </div>
          )}

          {/* Tabs */}
          <div className="mt-8 border-b border-gray-700 flex gap-6">
            <button
              onClick={() => setActiveTab('posts')}
              className={`pb-4 font-semibold transition ${
                activeTab === 'posts'
                  ? 'text-orange-500 border-b-2 border-orange-500'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              📝 My Posts ({articles.length})
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`pb-4 font-semibold transition ${
                activeTab === 'saved'
                  ? 'text-orange-500 border-b-2 border-orange-500'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              📌 Saved ({savedArticles.length})
            </button>
            <button
              onClick={() => setActiveTab('liked')}
              className={`pb-4 font-semibold transition ${
                activeTab === 'liked'
                  ? 'text-orange-500 border-b-2 border-orange-500'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              ❤️ Liked ({likedArticles.length})
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`pb-4 font-semibold transition ${
                activeTab === 'activity'
                  ? 'text-orange-500 border-b-2 border-orange-500'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              ⚡ Activity
            </button>
          </div>

          {/* Content Tab: My Posts */}
          {activeTab === 'posts' && (
            <div className="mt-6 space-y-4">
              {articles.map((article) => (
                <div key={article.id} className="p-4 bg-gray-900 rounded-lg border border-gray-700 hover:border-orange-500 transition cursor-pointer">
                  <h3 className="text-xl font-bold mb-2 hover:text-orange-500 transition">{article.title}</h3>
                  <p className="text-gray-400 mb-3">{article.excerpt}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{article.date}</span>
                    <div className="flex gap-4">
                      <span>❤️ {article.likes}</span>
                      <span>💬 {article.comments}</span>
                      <a href="#" className="text-orange-500 hover:underline">Read →</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Content Tab: Saved */}
          {activeTab === 'saved' && (
            <div className="mt-6 space-y-4">
              {savedArticles.map((article) => (
                <div key={article.id} className="p-4 bg-gray-900 rounded-lg border border-gray-700 hover:border-orange-500 transition cursor-pointer">
                  <h3 className="text-xl font-bold mb-2 hover:text-orange-500 transition">{article.title}</h3>
                  <p className="text-gray-400 mb-3">{article.excerpt}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{article.date}</span>
                    <div className="flex gap-4">
                      <span>❤️ {article.likes}</span>
                      <span>💬 {article.comments}</span>
                      <a href="#" className="text-orange-500 hover:underline">Read →</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Content Tab: Liked */}
          {activeTab === 'liked' && (
            <div className="mt-6 space-y-4">
              {likedArticles.map((article) => (
                <div key={article.id} className="p-4 bg-gray-900 rounded-lg border border-gray-700 hover:border-orange-500 transition cursor-pointer">
                  <h3 className="text-xl font-bold mb-2 hover:text-orange-500 transition">{article.title}</h3>
                  <p className="text-gray-400 mb-3">{article.excerpt}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{article.date}</span>
                    <div className="flex gap-4">
                      <span>❤️ {article.likes}</span>
                      <span>💬 {article.comments}</span>
                      <a href="#" className="text-orange-500 hover:underline">Read →</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Content Tab: Activity */}
          {activeTab === 'activity' && (
            <div className="mt-6 space-y-3">
              {activityHistory.map((item, index) => (
                <div key={index} className="p-4 bg-gray-900 rounded-lg border border-gray-700">
                  <div className="flex gap-3">
                    <span className="text-2xl">✨</span>
                    <div className="flex-1">
                      <p className="font-semibold">
                        {item.action}: <span className="text-orange-500">{item.article || item.user}</span>
                      </p>
                      <p className="text-sm text-gray-500">{item.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* RIGHT SIDEBAR - Hidden on mobile, visible on lg+ */}
      <aside className="hidden lg:flex lg:w-72 flex-col border-l border-gray-700 bg-black p-6 overflow-y-auto">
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

        <div className="mb-6 p-4 bg-gray-900 border border-gray-700 rounded-lg">
          <h3 className="font-bold text-white mb-3">Profile Stats</h3>
          <div className="space-y-2 text-sm text-gray-400">
            <p>📊 Member for 1+ year</p>
            <p>📈 Top contributor</p>
            <p>🎖️ Verified author</p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-white mb-4 text-lg">Popular Tags</h3>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-gray-900 border border-orange-500 border-opacity-50 rounded-full text-orange-500 text-xs hover:border-opacity-100 cursor-pointer">#React</span>
            <span className="px-3 py-1 bg-gray-900 border border-gray-700 rounded-full text-gray-400 text-xs hover:border-orange-500 cursor-pointer">#JavaScript</span>
            <span className="px-3 py-1 bg-gray-900 border border-gray-700 rounded-full text-gray-400 text-xs hover:border-orange-500 cursor-pointer">#WebDev</span>
            <span className="px-3 py-1 bg-gray-900 border border-gray-700 rounded-full text-gray-400 text-xs hover:border-orange-500 cursor-pointer">#NextJS</span>
            <span className="px-3 py-1 bg-gray-900 border border-gray-700 rounded-full text-gray-400 text-xs hover:border-orange-500 cursor-pointer">#Tailwind</span>
          </div>
        </div>

        <div className="p-4 bg-orange-500 bg-opacity-10 border border-orange-500 border-opacity-30 rounded-lg">
          <p className="text-sm text-gray-300">
            <span className="font-bold text-orange-500">Tip:</span> Share your profile link with others to grow your audience!
          </p>
        </div>
      </aside>
    </div>
  );
}
