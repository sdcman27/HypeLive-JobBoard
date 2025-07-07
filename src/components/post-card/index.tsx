// components/PostCard.tsx
import { Heart } from "lucide-react";
import Image from "next/image";

export default function PostCard({
  userImage,
  username,
  postMedia,
  category,
  likes,
  thumbnail,
}: {
  userImage: string;
  username: string;
  postMedia: string;
  category: string;
  likes: number;
  thumbnail: string;
}) {
  return (
    <div className="bg-[#1c1c1e] rounded-xl overflow-hidden border border-[#2c2c2e] w-full max-w-3xl mx-auto mt-4">
      {/* Header */}
      <div className="flex justify-between items-center p-4">
        <div className="flex items-center gap-3">
          <Image
            src={userImage}
            alt={username}
            width={40}
            height={40}
            className="rounded-full object-cover w-10 h-10"
          />
          <div className="text-white font-medium">{username}</div>
        </div>
        <span className="bg-primary text-black text-xs font-semibold px-3 py-1 rounded-full">
          {category}
        </span>
      </div>
      {/* Media */}
      <div className="w-full h-80 bg-black">
        {/* <Image
        width={650}
        height={500}
          src={postMedia}
          alt="Post media"
          className="w-full h-full object-cover"
        /> */}
        <video
          className="w-full h-full object-cover"
          controls
          autoPlay
          muted
          loop
          playsInline
          poster={thumbnail}
        >
          <source src={postMedia} type="application/x-mpegURL" />
          Your browser does not support the video.
        </video>
        {/* If it's video, replace <img> with <video controls /> */}
      </div>

      {/* Footer */}
      <div className="p-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-white-400 font-medium">
          <Heart
            className="fill-red-400 hover:scale-110 transition"
            color="red"
            size={20}
          />
          {likes}
        </div>
      </div>
    </div>
  );
}
