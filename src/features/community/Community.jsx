import Post from "./Post";
import posts from "../../../data/posts";

function Community() {
  return (
    <div className="flex flex-col items-center py-8">
      <h1 className="text-2xl font-extrabold mb-6">Around Jaipur</h1>
      <ul className="w-full flex flex-col items-center">
        {posts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </ul>
    </div>
  );
}

export default Community;
