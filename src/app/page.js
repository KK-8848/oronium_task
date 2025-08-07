import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"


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
    <div className="min-h-screen bg-gray-50 px-52">
      {/* Header */}
      <header className="bg-[#FAFAFA] ">
        <div className="max-w-screen  px-4 sm:px-6 lg:px-28">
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
            <nav className="hidden md:flex  space-x-8 items-center ">
              <Link href="#" className=" hover:text-gray-600">Homepage</Link>
              <Link href="#" className=" hover:text-gray-600">About us</Link>
              <Link href="#" className=" hover:text-gray-600">Features</Link>
              <Link href="#" className=" hover:text-gray-600 font-medium">Blog</Link>
              <Link href="#" className="hover:text-gray-600">Contact us</Link>

            </nav>
            <div className="flex space-x-2">
            <Button className="bg-white text-gray-900 hover:bg-gray-100 rounded-b-lg px-4 border border-gray-300">
              Demo
            </Button>
            <Button className="bg-black text-white hover:bg-gray-800 rounded-b-lg px-5">
              Get Started
            </Button>
            </div>
          </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full md:px-32 lg:px-28 xl:px-28 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Featured Post */}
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
                      <h1 className="text-5xl font-bold text-white mb-2">
                        {posts[0]?.title || "Unlocking Business Efficiency with SaaS Solutions"}
                      </h1>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Sidebar - Other Featured Posts */}
          <div className="lg:col-span-2">
            <div className="  h-4/6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-8">Other featured posts</h2>
              <div className="space-y-3">
               {posts.slice(1, 6).map((post, index) => (
        <Link key={index} href={`/blogs/${post.id}`}>
          <div
            className="flex w-[650px] items-start space-x-3 py-1 px-2 border-b border-gray-200 last:border-0 
                       hover:bg-gray-100 rounded-lg transition duration-200 cursor-pointer group"
          >
            <Image
              src={`/image-${index + 2}.jpg`}
              alt=""
              width={48}
              height={48}
              className="w-20 h-20 rounded-lg object-cover flex-shrink-0 group-hover:scale-105 transition-transform duration-200"
              unoptimized
            />
            <div className="flex-1 max-w-96 items-center flex p-2">
              <h3 className="text-xl font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                {post.title}
              </h3>
            </div>
          </div>
        </Link>
      ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Posts Section */}
        <section className="mt-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Recent Posts</h2>
            <Link href="/allposts" className="text-gray-600 hover:text-gray-900 font-medium">
              All Posts
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(6, 9).map((post, index) => (
              <Link key={index} href={`/blogs/${post.id}`}>
                <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group ">
                  <div className="overflow-hidden">
                    <Image
                      src={`/image-${index + 7}.jpg`}
                      alt=""
                      width={300}
                      height={200}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                      unoptimized
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors duration-200">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      { post.content?.substring(0, 150) + "..."}
                    </p>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-300 rounded-full group-hover:bg-blue-100 transition-colors duration-200"></div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <span className="font-medium">{post.author || "Anonymous"}</span>
                          <span>•</span>
                          <span>{post.readTime || "3 min read"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
