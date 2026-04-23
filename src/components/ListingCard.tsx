import { ListingData } from "../data/ListingData";
import { tagColors } from "../data/TagColors";
import forest from "../assets/forest.jpg";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


const ListingCard = () => {
  const navigate = useNavigate();
  const allTags = [...new Set(ListingData.flatMap((listing) => listing.tags))];
  const [tagName, setTagName] = useState<string | null>(null);
  const filteredData = tagName
    ? ListingData.filter((listing) => listing.tags.includes(tagName))
    : ListingData;

  return (
    <div className="bg-white dark:bg-gray-900 px-4 transition-colors duration-300">
      <div className="mt-20 max-w-7xl mx-auto py-10 grid gap-8 md:grid-cols-3">

        {/* LEFT SECTION */}
        <section className="md:col-span-2">
          <div className="pb-4">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              What's hot?
            </p>
            <p className="text-gray-900 dark:text-white font-bold text-lg">
              {tagName ? `Post related to "${tagName}"` : "Featured Posts"}
            </p>
          </div>

          <div className="grid gap-6">
            {filteredData.slice(0, 5).map((i, j) => (
              <div
                key={j}
                className=" flex flex-col md:flex-row gap-4 
                bg-white shadow-sm dark:bg-[#1E293B] dark:shadow-none rounded-xl transition-all duration-300 hover:shadow-md hover:scale-[1.02]"
                onClick={() => navigate(`/post/${i.id}`)}
              >

                {/* IMAGE */}
                <img
                  src={forest}
                  className="w-full md:w-60 h-40 object-cover rounded-lg"
                  alt="post"
                />

                {/* CONTENT */}
                <div className="flex-1 min-w-0 p-4">

                  <p className="font-bold text-gray-900 dark:text-white line-clamp-1">
                    {i.title}
                  </p>

                  {/* TAGS */}
                  <div className="flex gap-2 py-2 flex-wrap">
                    {i.tags.map((tag, idx) => (
                      <div
                        key={idx}
                        className={`${tagColors[tag]} px-3 py-1 rounded-full text-xs font-medium`}
                      >
                        {tag}
                      </div>
                    ))}
                  </div>

                  <p className="text-gray-600 dark:text-[#94A3AC] text-sm line-clamp-2">
                    {i.description}
                  </p>

                  <p className="text-xs text-gray-500 dark:text-[#94A3AC] pt-2">
                    {i.author} • {i.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* RIGHT SECTION */}
        <section className="space-y-8">

          {/* CATEGORIES */}
          <div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Discover by topics
            </p>
            <p className="text-gray-900 dark:text-white font-bold text-lg pb-3">
              Categories
            </p>

            <div className="flex flex-wrap gap-2">
              {allTags.map((tag, j) => (
                <button
                  key={j}
                  className={`${tagColors[tag]} px-3 py-1 rounded-full text-xs font-medium`}
                  onClick={() => setTagName(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* LATEST POSTS */}
          <div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              What's new?
            </p>
            <p className="pb-3 font-bold text-lg text-gray-900 dark:text-white">
              Latest Posts
            </p>

            <div className="grid gap-5">
              {ListingData.slice(0, 5).map((i, j) => (
                <div
                  key={j}
                  className="p-4 flex flex-col gap-3 
                  bg-white shadow-sm dark:bg-[#1E293B] dark:shadow-none rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-md"
                  onClick={() => navigate(`/post/${i.id}`)}
                >
                  <div className="flex justify-between">
                    <div className="flex gap-2 flex-wrap">
                      {i.tags.map((tag, idx) => (
                        <div
                          key={idx}
                          className={`${tagColors[tag]} px-3 py-1 rounded-full text-xs font-medium`}
                        >
                          {tag}
                        </div>
                      ))}
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-black dark:text-white" />
                  </div>

                  <p className="text-sm text-gray-900 dark:text-white line-clamp-2">
                    {i.title}
                  </p>

                  <p className="text-xs text-gray-500 dark:text-[#94A3AC]">
                    {i.author} • {i.date}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </section>
      </div>
    </div>
  );
};

export default ListingCard;