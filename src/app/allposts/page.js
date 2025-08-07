'use client'
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, ArrowLeft } from "lucide-react"
import Navbar from "@/components/ui/navbar"
import { PostsGrid } from "@/components/posts"

export default function AllPostsPage() {
  const [posts, setPosts] = useState([])
  const [filteredPosts, setFilteredPosts] = useState([])
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)

  // Fetch posts on component mount
  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await fetch('https://689481cebe3700414e137640.mockapi.io/api/posts')
        if (res.ok) {
          const data = await res.json()
          setPosts(data)
          setFilteredPosts(data)
        }
      } catch (error) {
        console.error('Failed to fetch posts:', error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchPosts()
  }, [])

  // Filter posts based on search query
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredPosts(posts)
    } else {
      const filtered = posts.filter(post =>
        post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author?.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setFilteredPosts(filtered)
    }
  }, [searchQuery, posts])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>

        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">All Posts</h1>
          <p className="text-gray-600">Discover all our articles and insights</p>
        </div>

        {/* Search Bar */}
        <div className="mb-12">
          <div className="relative max-w-2xl">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-4 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              placeholder="Search posts by title, content, category, or author..."
            />
          </div>
          {searchQuery && (
            <div className="mt-4 text-sm text-gray-600">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'result' : 'results'} found for "{searchQuery}"
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="text-gray-600">Loading posts...</div>
          </div>
        )}

        {/* No Results */}
        {!loading && filteredPosts.length === 0 && searchQuery && (
          <div className="text-center py-12">
            <div className="text-gray-600 mb-4">No posts found matching your search.</div>
            <Button 
              onClick={() => setSearchQuery("")}
              className="bg-gray-100 text-gray-700 hover:bg-gray-200"
            >
              Clear Search
            </Button>
          </div>
        )}

        {/* Posts Grid */}
        {!loading && filteredPosts.length > 0 && (
          <PostsGrid 
            posts={filteredPosts}
            startIndex={0}
            className="gap-8"
          />
        )}

        {/* Load More Button (if needed for pagination) */}
        {!loading && filteredPosts.length > 0 && !searchQuery && (
          <div className="text-center mt-12">
            <p className="text-gray-600">
              Showing all {filteredPosts.length} posts
            </p>
          </div>
        )}
      </main>
    </div>
  )
}
