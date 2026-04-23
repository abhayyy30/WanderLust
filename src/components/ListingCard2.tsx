import { ListingData } from "../data/ListingData";
import { tagColors } from "../data/TagColors";
import forest from "../assets/forest.jpg";
import { useNavigate } from "react-router-dom";
export const ListingCard2 = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white dark:bg-gray-900 px-4 transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto py-10">
        
        {/* HEADING */}
        <p className="font-bold text-gray-900 dark:text-white text-xl md:text-2xl pb-6">
          All Posts
        </p>

        {/* GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          
          {ListingData.map((i, j) => (
            <div
              key={j}
              className="bg-white dark:bg-[#1E293B] 
              text-gray-900 dark:text-white 
              rounded-xl overflow-hidden flex flex-col 
              shadow-sm dark:shadow-none  dark:border-gray-700
              transition-all duration-300 hover:shadow-md hover:scale-[1.02]"
              onClick={() => navigate(`/post/${i.id}`)}
            >
              
              {/* IMAGE */}
              <img
                src={forest}
                className="w-full h-48 object-cover"
                alt="post"
              />

              {/* CONTENT */}
              <div className="p-4 flex flex-col gap-2">
                
                <p className="text-xs text-gray-500 dark:text-[#94A3AC]">
                  {i.author} • {i.date}
                </p>

                <p className="font-semibold text-base line-clamp-1">
                  {i.title}
                </p>

                <p className="text-gray-600 dark:text-[#94A3AC] text-sm line-clamp-2">
                  {i.description}
                </p>

                {/* TAGS */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {i.tags.slice(0, 2).map((tag, idx) => (
                    <div
                      key={idx}
                      className={`${tagColors[tag]} px-3 py-1 rounded-full text-xs font-medium`}
                    >
                      {tag}
                    </div>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};