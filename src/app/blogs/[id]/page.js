import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, Clock, User } from "lucide-react"

async function getPost(id) {
  const res = await fetch(`https://689481cebe3700414e137640.mockapi.io/api/posts/${id}`);

  if (!res.ok) {
    throw new Error('Failed to fetch post');
  }

  return res.json();
}

export default async function BlogPostPage({ params }) {
  const post = await getPost(params.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">B</span>
                </div>
                <span className="text-3xl font-bold text-gray-900">Beyond UI</span>
              </div>
            </div>
            <div className="flex-1 flex justify-end space-x-8">
              <nav className="hidden md:flex space-x-8 items-center">
                <Link href="/" className="hover:text-gray-600">Homepage</Link>
                <Link href="#" className="hover:text-gray-600">About us</Link>
                <Link href="#" className="hover:text-gray-600">Features</Link>
                <Link href="#" className="hover:text-gray-600 font-medium">Blog</Link>
                <Link href="#" className="hover:text-gray-600">Contact us</Link>
              </nav>
              <div className="flex space-x-2">
                <Button className="bg-white text-gray-900 hover:bg-gray-100 rounded-lg px-4 border border-gray-300">
                  Demo
                </Button>
                <Button className="bg-black text-white hover:bg-gray-800 rounded-lg px-5">
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </div>

        {/* Article Header */}
        <article className="bg-white rounded-2xl overflow-hidden shadow-sm">
          {/* Featured Image */}
          <div className="relative h-96 md:h-[500px]">
            <Image
              src={`/image-${post.id}.jpg`}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-opacity-20"></div>
          </div>

          {/* Article Content */}
          <div className="p-8 md:p-12">
            {/* Category Badge */}
            {post.category && (
              <Badge className="bg-gray-800 text-white mb-6">
                {post.category}
              </Badge>
            )}

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 mb-8 text-gray-600">
              <div className="flex items-center">
                <User className="w-4 h-4 mr-2" />
                <span>{post.author || "Anonymous"}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                <span>{new Date(post.createdAt).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                <span>{post.readTime || "5 min read"}</span>
              </div>
            </div>


            {/* Article Content */}
            <div className="prose prose-lg max-w-none">
              {post.content ? (
                <div 
                  className="text-gray-800 leading-relaxed space-y-6"
                  dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br/>') }}
                />
              ) : (
                <div className="text-gray-800 leading-relaxed space-y-6">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
                    incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
                    exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                  <p>
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu 
                    fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in 
                    culpa qui officia deserunt mollit anim id est laborum.
                  </p>
                  <p>
                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque 
                    laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi 
                    architecto beatae vitae dicta sunt explicabo.
                  </p>
                </div>
              )}
            </div>

            {/* Tags */}
            {post.tags && (
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.split(',').map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-gray-600">
                      {tag.trim()}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Navigation */}
        <div className="mt-12 flex justify-between items-center">
          <Link 
            href="/"
            className="inline-flex items-center px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            All Posts
          </Link>
          
          <Button className="bg-black text-white hover:bg-gray-800">
            Share Article
          </Button>
        </div>
      </main>
    </div>
  )
}
