import { getContent, getPosts } from "@/actions/workspace";
import Posts from "@/components/global/posts";
import VideoCard from "@/components/global/videos/video-card";

export default async function Home() {
  const videos = await getContent();
  const posts = await getPosts();

  return (
    <div className="flex items-center justify-center flex-col gap-2">
      <h1 className="text-2xl font-bold">A message from the team</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {videos.status === 200
          ? videos.data.map((video) => (
            <VideoCard
              key={video.id}
              {...video}
              workspaceId={video.workspaceId}
            />
          )) : (
            <h2>No videos found</h2>
          )
        }
        <Posts
          title={posts.title}
          html={posts.html}
        />
      </div>
    </div>
  );
}