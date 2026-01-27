import { FaStar, FaEye, FaBookmark, FaShareAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const NewsCard = ({ news }) => {
  const {
    title,
    thumbnail_url,
    author,
    rating,
    total_view,
    details,
  } = news;

  return (
    <div className="card bg-bas shadow-lg m-4  ">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">{author.published_date}</p>
          </div>
        </div>

        <div className="flex gap-3 text-gray-500">
          <FaBookmark className="cursor-pointer" />
          <FaShareAlt className="cursor-pointer" />
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <h2 className="card-title text-lg font-bold text-black">{title}</h2>

        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-lg my-3 w-full h-80"
        />

        <p className="text-sm text-gray-600">
          {details.slice(0, 150)}...
          <Link to = {`/news/${news._id}`} className="text-primary font-semibold cursor-pointer ml-1">
            Read More
          </Link>
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-6 pb-4">
        <div className="flex items-center gap-1 text-orange-400">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} />
          ))}
          <span className="text-gray-700 ml-2 font-medium">
            {rating.number}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>

    </div>
  );
};

export default NewsCard;
