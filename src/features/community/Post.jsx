import {
  AiOutlineUser,
  AiOutlineArrowUp,
  AiOutlineComment,
} from "react-icons/ai";
import { formatDistanceToNow } from "date-fns";

function Post({ post }) {
  // Convert dd/mm/yyyy → Date object
  const [day, month, year] = post.date.split("/");
  const formattedDate = new Date(`${year}-${month}-${day}`);

  return (
    <li className="w-full max-w-2xl rounded-2xl bg-stone-100 shadow-lg p-4 mb-8">
      {/* Header */}
      <div className="flex items-center justify-between text-gray-600 text-sm mb-3">
        <div className="flex items-center gap-2">
          <AiOutlineUser className="h-5 w-5 text-gray-500" />
          <span className="font-semibold">{post.user}</span>
          <span>
            • {formatDistanceToNow(formattedDate, { addSuffix: true })}
          </span>
        </div>
        <span className="text-gray-500 italic">{post.location}</span>
      </div>

      {/* Image */}
      <div className="rounded-xl overflow-hidden mb-3">
        <img
          src={`./images/${post.img}`}
          alt={post.issue}
          className="w-full object-cover"
        />
      </div>

      {/* Issue Text */}
      <p className="mb-4 text-gray-800 font-medium">{post.issue}</p>

      {/* Footer */}
      <div className="flex items-center gap-6 text-gray-600">
        {/* Upvote */}
        <div className="flex items-center gap-1">
          <AiOutlineArrowUp className="h-5 w-5 cursor-pointer hover:text-violet-600" />
          <span className="font-semibold">{post.upvotes}</span>
        </div>

        {/* Comment */}
        <div className="flex items-center gap-1">
          <AiOutlineComment className="h-5 w-5 cursor-pointer hover:text-violet-600" />
          <span className="font-medium">Comment</span>
        </div>
      </div>
    </li>
  );
}

export default Post;
