// "use client";

// import { useEffect, useRef } from "react";
// import Hls from "hls.js";
// import Image from "next/image";

// export default function ShowcaseTape({
//   videoUrl,
//   thumbnail,
// }: {
//   videoUrl?: string;
//   thumbnail?: string;
// }) {
//   const videoRef = useRef<HTMLVideoElement>(null);

//   useEffect(() => {
//     if (videoUrl && videoRef.current) {
//       if (Hls.isSupported()) {
//         const hls = new Hls();
//         hls.loadSource(videoUrl);
//         hls.attachMedia(videoRef.current);

//         return () => {
//           hls.destroy();
//         };
//       } else if (
//         videoRef.current.canPlayType("application/vnd.apple.mpegurl")
//       ) {
//         videoRef.current.src = videoUrl;
//       }
//     }
//   }, [videoUrl]);

//   // Determine fallback image
//   const fallbackImage = thumbnail || "/png/player.png";

//   return (
//     <div className="my-8">
//       <h3 className="text-lg font-semibold mb-2">Showcase Tape</h3>

//       {videoUrl ? (
//         <video
//           ref={videoRef}
//           controls
//           className="w-full rounded-xl"
//           poster={fallbackImage}
//         />
//       ) : (
//         <Image
//           src={fallbackImage}
//           alt="Showcase thumbnail"
//           width={1050}
//           height={590}
//           priority
//           className="w-full rounded-xl"
//         />
//       )}
//     </div>
//   );
// }

"use client";

import { useEffect, useRef } from "react";
import Hls from "hls.js";
import Image from "next/image";

export default function ShowcaseTape({
  videoUrl,
  thumbnail,
  title,
}: {
  videoUrl?: string;
  thumbnail?: string;
  title?: string;
}) {
  console.log("videoUrl", videoUrl, "thumbnail", thumbnail, "title", title);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoUrl && videoRef.current) {
      if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(videoUrl);
        hls.attachMedia(videoRef.current);

        return () => {
          hls.destroy();
        };
      } else if (
        videoRef.current.canPlayType("application/vnd.apple.mpegurl")
      ) {
        videoRef.current.src = videoUrl;
      }
    }
  }, [videoUrl]);

  const fallbackImage = thumbnail || "/png/player.png";

  return (
    <div className="my-8">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>

      <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
        {videoUrl ? (
          <video
            ref={videoRef}
            controls
            poster={fallbackImage}
            className="absolute top-0 left-0 w-full h-full object-cover"
          />
        ) : (
          <Image
            src={fallbackImage}
            alt="Showcase thumbnail"
            fill
            priority
            className="object-cover"
          />
        )}
      </div>
    </div>
  );
}
