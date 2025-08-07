import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default function PostCard({ post, imageIndex, className = "" }) {
  return (
    <Link href={`/blogs/${post.id}`}>
      <article className={`bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group flex flex-col h-full ${className}`}>
        {/* Image Container - Fixed Height */}
        <div className="overflow-hidden h-44 sm:h-48 flex-shrink-0">
          <Image
            src={`/image-${imageIndex}.jpg`}
            alt={post.title}
            width={400}
            height={192}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        
        {/* Content Container - Flexible Height */}
        <div className="p-4 sm:p-6 flex flex-col flex-grow">
          {/* Category Badge */}
          {post.category && (
            <Badge className="bg-gray-800 text-white mb-3 w-fit text-xs">
              {post.category}
            </Badge>
          )}
          
          {/* Title - Fixed Height with Line Clamp */}
          <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors duration-200 line-clamp-2 min-h-[3rem] sm:min-h-[3.5rem]">
            {post.title}
          </h3>
          
          {/* Description - Flexible Height */}
          <p className="text-gray-600 text-sm leading-relaxed flex-grow line-clamp-3 mb-4">
            { post.content?.substring(0, 120) + "..." || "Read more to discover the full content of this article."}
          </p>
          
          {/* Meta Information - Fixed Position at Bottom */}
          <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500 mt-auto">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-300 rounded-full group-hover:bg-blue-100 transition-colors duration-200"></div>
              <span className="font-medium truncate">{post.author || "Anonymous"}</span>
            </div>
            <span className="flex-shrink-0">{post.readTime || "5 min read"}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}

// Grid Container Component
export function PostsGrid({ posts, startIndex = 0, count = null, className = "" }) {
  const displayPosts = count ? posts.slice(startIndex, startIndex + count) : posts.slice(startIndex)
  
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 ${className}`}>
      {displayPosts.map((post, index) => (
        <PostCard 
          key={post.id} 
          post={post} 
          imageIndex={(startIndex + index) % 9 + 1}
        />
      ))}
    </div>
  )
}

// Featured Post Component (Larger Card)


// Sidebar Post Item Component
export function SidebarPostItem({ post, imageIndex, className = "" }) {
  return (
    <Link href={`/blogs/${post.id}`}>
      <div className={`flex w-full items-start space-x-3 py-3 px-2 border-b border-gray-800 last:border-0 rounded-lg transition duration-200 cursor-pointer group ${className}`}>
        <Image
          src={`/image-${imageIndex}.jpg`}
          alt=""
          width={48}
          height={48}
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover flex-shrink-0 group-hover:scale-105 transition-transform duration-200"
          unoptimized
        />
        <div className="flex-1 min-w-0 flex items-center p-1 sm:p-2">
          <h3 className="text-sm sm:text-base lg:text-lg font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200 leading-tight">
            {post.title}
          </h3>
        </div>
      </div>
    </Link>
  )
}

// Sidebar Posts Container
export function SidebarPosts({ posts, startIndex = 1, count = 5, className = "" }) {
  const displayPosts = posts.slice(startIndex, startIndex + count)
  
  return (
    <div className={` ${className}`}>
      {displayPosts.map((post, index) => (
        <SidebarPostItem 
          key={post.id} 
          post={post} 
          imageIndex={startIndex + index + 1}
        />
      ))}
    </div>
  )
}
