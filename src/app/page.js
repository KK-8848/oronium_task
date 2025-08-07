import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Navbar from "@/components/ui/navbar"
import { FeaturedPostCard, SidebarPosts, PostsGrid } from "@/components/posts"


async function getPosts() {
  const res = await fetch('https://689481cebe3700414e137640.mockapi.io/api/posts');

  if (!res.ok) {
    throw new Error('Failed to fetch posts');
  }

  return res.json();
}
export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto  px-4 sm:px-6 lg:px-6 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Featured Post */}
          <div className="lg:col-span-3 md:mt-5">
            <div className="lg:col-span-3">
            <Link href={`/blogs/${posts[0]?.id || '1'}`}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer">
                <div className="relative">
                  <Image
                    src="/image-1.jpg"
                    alt={posts[0]?.title || "Featured post"}
                    width={1000}
                    height={500}
                    className="w-full h-96 sm:h-[450px] md:h-[500px] lg:h-[550px] object-cover transition-transform duration-300 hover:scale-105"
                    unoptimized
                    priority
                  />
                  <div className="absolute inset-0 bg-opacity-40 flex flex-col justify-end p-8">
                    <div className="backdrop-blur-sm bg-opacity-30 rounded-lg p-4 -m-4">
                      <Badge className="bg-gray-800 text-white w-fit mb-4">{posts[0]?.category || "Business"}</Badge>
                      <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">
                        {posts[0]?.title || "Unlocking Business Efficiency with SaaS Solutions"}
                      </h1>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
          </div>

          {/* Sidebar - Other Featured Posts */}
          <div className="lg:col-span-2 mt-6 lg:mt-0">
            <div className="h-full">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">Other featured posts</h2>
              <SidebarPosts 
                posts={posts} 
                startIndex={1} 
                count={5}
              />
            </div>
          </div>
        </div>

        {/* Recent Posts Section */}
        <section className="mt-8 md:mt-12">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 md:mb-8 gap-4">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900">Recent Posts</h2>
            <Link href="/allposts" className="text-gray-600 hover:text-gray-900 font-medium text-sm md:text-base">
              All Posts &rarr;
            </Link>
          </div>

          <PostsGrid 
            posts={posts} 
            startIndex={6} 
            count={3}
          />
          
        </section>
      </main>
    </div>
  )
}
