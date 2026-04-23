import { ListingData } from "../data/ListingData";
import { useParams, useNavigate } from "react-router-dom";
import dummyimg from "../assets/forest.jpg";
import { ChevronRight } from "lucide-react";
import { tagColors } from "../data/TagColors";

export const DisplayContent = () => {
  const { id } = useParams();
  const post = ListingData[Number(id) - 1];
  const navigate = useNavigate();

  if (!post)
    return <div className="p-10 text-gray-900 dark:text-white">Post not found</div>;

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300">

      {/* HERO SECTION */}
      <div className="relative">
        <img
          src={dummyimg}
          alt="post"
          className="w-full h-95 object-cover brightness-50"
        />

        {/* Overlay Content */}
        <div className="absolute top-20 left-0 w-full h-full flex flex-col justify-center px-4 sm:px-8 md:px-10">

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className={`${tagColors[tag]} px-3 py-1 rounded-full text-xs font-medium`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold max-w-3xl mb-4 text-white">
            {post.title}
          </h1>

          {/* Author */}
          <p className="text-gray-300 text-sm sm:text-base">
            {post.author}
            <br />
            <span className="text-xs sm:text-sm">{post.date}</span>
          </p>
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="mx-auto px-4 sm:px-6 md:px-0 py-8 md:py-12 max-w-3xl">
        <p className="text-base sm:text-lg md:text-[19px] text-gray-700 dark:text-gray-300 leading-relaxed">
          {post.description}
        </p>
      </div>

      {/* RELATED BLOGS */}
      <div className="px-4 sm:px-6 md:px-10 pb-10 flex flex-col sm:flex-row gap-4 sm:gap-0 justify-between items-start sm:items-center font-bold text-gray-700 dark:text-gray-200">
        
        <h2 className="text-xl sm:text-2xl">Related Blogs</h2>

        <div
          className="flex items-center gap-2 text-gray-500 dark:text-gray-400 cursor-pointer hover:text-gray-800 dark:hover:text-white transition"
          onClick={() => navigate("/")}
        >
          <span className="text-sm sm:text-base">see more blogs</span>
          <ChevronRight />
        </div>
      </div>
    </div>
  );
};