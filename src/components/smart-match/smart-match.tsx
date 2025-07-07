// "use client";

// import React, { useState } from "react";
// import { useRouter } from "next/navigation";
// import SearchBar from "../custom-search/custom-search";

// const SmartMatch = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const router = useRouter();

//   const handleSearch = () => {
//     const trimmed = searchTerm.trim();
//     if (trimmed) {
//       router.push(`/dashboard/smart-match/${encodeURIComponent(trimmed)}`);
//     }
//   };
//   return (
//     <div className="relative bg-black min-h-screen overflow-hidden">
//       {/* ✅ Background image placed absolutely */}
//       <img
//         src="/png/smart-match-bg.png"
//         alt="Background Graphic"
//         className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
//       />

//       {/* ✅ Foreground content */}
//       <div className="relative z-10 px-6 py-16 max-w-5xl mx-auto">
//         {/* ✅ Heading */}

//         <h1 className="font-poppins text-center font-extrabold text-4xl md:text-7xl text-white leading-[110.25%] mb-6">
//           Search with{" "}
//           <span className="inline-flex items-center gap-2">
//             <span
//               className="text-transparent bg-clip-text"
//               style={{
//                 backgroundImage:
//                   "linear-gradient(90deg, #70602C 0%, #D2BF91 50%, #70602C 100%)",
//                 WebkitBackgroundClip: "text",
//                 WebkitTextFillColor: "transparent",
//               }}
//             >
//               Seamless
//             </span>{" "}
//             <span className="flex items-center justify-center gap-2">
//               <span>Power</span>
//               <svg
//                 xmlns="http:www.w3.org/2000/svg"
//                 width="30"
//                 height="36"
//                 viewBox="0 0 30 36"
//                 fill="none"
//               >
//                 <path
//                   d="M13.9998 20.2695C13.9548 21.0195 12.9827 21.28 12.5688 20.653L10.1404 16.9723C9.60624 16.1633 8.89097 15.4899 8.05133 15.0054C7.21169 14.5208 6.27075 14.2386 5.3031 14.1809L0.903881 13.9174C0.153982 13.8723 -0.106523 12.9001 0.52039 12.4862L4.20055 10.0578C5.00944 9.52358 5.68279 8.80828 6.16721 7.96859C6.65165 7.12889 6.93384 6.18788 6.99144 5.22014L7.25469 0.820519C7.26377 0.656502 7.32441 0.499546 7.42796 0.372041C7.53151 0.24454 7.67268 0.152999 7.83134 0.110488C7.98999 0.0679769 8.15802 0.0766672 8.31145 0.13531C8.46488 0.193957 8.59587 0.299566 8.68574 0.43707L11.1141 4.11772C11.648 4.92655 12.3629 5.59994 13.2022 6.08454C14.0414 6.56915 14.982 6.85167 15.9493 6.90971L20.3506 7.17267C20.5146 7.18175 20.6716 7.24241 20.7991 7.34598C20.9266 7.44954 21.0181 7.59074 21.0606 7.74941C21.1031 7.90808 21.0945 8.07612 21.0358 8.22956C20.9772 8.383 20.8716 8.51401 20.7341 8.60388L17.054 11.0323C16.2453 11.5662 15.572 12.2811 15.0874 13.1204C14.6029 13.9598 14.3205 14.9004 14.2625 15.8678L13.9998 20.2695ZM24.9088 28.7483C24.9031 28.8467 24.8666 28.9408 24.8043 29.0172C24.7421 29.0936 24.6574 29.1484 24.5623 29.1739C24.4671 29.1994 24.3663 29.1943 24.2742 29.1592C24.1822 29.1242 24.1035 29.061 24.0494 28.9786L22.5925 26.7707C21.942 25.7867 20.8681 25.1666 19.6908 25.0952L17.0504 24.9373C16.9521 24.9316 16.858 24.895 16.7816 24.8328C16.7052 24.7706 16.6504 24.6858 16.6249 24.5907C16.5994 24.4955 16.6045 24.3947 16.6396 24.3026C16.6746 24.2105 16.7378 24.1318 16.8201 24.0777L19.0278 22.6208C19.5131 22.3004 19.9172 21.8714 20.208 21.3677C20.4987 20.864 20.6682 20.2995 20.703 19.7189L20.8607 17.0783C20.8664 16.98 20.9029 16.8859 20.9651 16.8095C21.0274 16.7331 21.1121 16.6783 21.2072 16.6528C21.3024 16.6273 21.4032 16.6324 21.4952 16.6675C21.5873 16.7025 21.666 16.7657 21.7201 16.848L23.177 19.056C23.4974 19.5414 23.9264 19.9456 24.4301 20.2364C24.9337 20.5272 25.4982 20.6967 26.0787 20.7315L28.7191 20.8894C28.8174 20.8951 28.9115 20.9317 28.9879 20.9939C29.0643 21.0561 29.1191 21.1408 29.1446 21.236C29.1701 21.3312 29.165 21.432 29.1299 21.5241C29.0949 21.6161 29.0317 21.6948 28.9494 21.749L26.7417 23.2059C26.2564 23.5263 25.8523 23.9553 25.5615 24.459C25.2708 24.9627 25.1013 25.5272 25.0665 26.1077L24.9088 28.7483ZM10.7488 34.8882C10.7441 34.9531 10.7193 35.015 10.6778 35.0651C10.6364 35.1153 10.5803 35.1513 10.5175 35.1682C10.4546 35.185 10.388 35.1819 10.3271 35.1591C10.2661 35.1364 10.2137 35.0952 10.1772 35.0413L9.20628 33.5708C8.77295 32.9132 8.05613 32.4993 7.27006 32.4527L5.51121 32.3471C5.44629 32.3424 5.38445 32.3176 5.33427 32.2762C5.28409 32.2347 5.24807 32.1787 5.23123 32.1158C5.21438 32.0529 5.21754 31.9864 5.24026 31.9254C5.26299 31.8644 5.30416 31.812 5.35804 31.7755L6.82843 30.8046C7.15243 30.5909 7.42214 30.3047 7.61618 29.9685C7.81022 29.6324 7.92322 29.2557 7.94623 28.8682L8.05176 27.1092C8.05643 27.0443 8.08122 26.9824 8.12267 26.9322C8.16412 26.8821 8.22018 26.846 8.28304 26.8292C8.34591 26.8124 8.41246 26.8155 8.47345 26.8383C8.53444 26.861 8.58683 26.9022 8.62334 26.956L9.59424 28.4266C9.80789 28.7507 10.0941 29.0204 10.4302 29.2145C10.7663 29.4086 11.143 29.5216 11.5305 29.5447L13.2872 29.6508C13.3521 29.6555 13.414 29.6803 13.4642 29.7218C13.5143 29.7632 13.5504 29.8193 13.5672 29.8822C13.584 29.945 13.5809 30.0116 13.5582 30.0726C13.5354 30.1336 13.4943 30.186 13.4404 30.2225L11.97 31.1934C11.3125 31.6267 10.8987 32.3436 10.8522 33.1297L10.7488 34.8882Z"
//                   fill="url(#paint0_linear_5431_7546)"
//                 />
//                 <defs>
//                   <linearGradient
//                     id="paint0_linear_5431_7546"
//                     x1="9.91771"
//                     y1="-0.448555"
//                     x2="18.8621"
//                     y2="32.9323"
//                     gradientUnits="userSpaceOnUse"
//                   >
//                     <stop stop-color="#70602C" />
//                     <stop
//                       offset="0.5"
//                       stop-color="#D2BF91"
//                       stop-opacity="0.976471"
//                     />
//                     <stop offset="1" stop-color="#70602C" />
//                   </linearGradient>
//                 </defs>
//               </svg>
//             </span>
//           </span>
//         </h1>

//         {/* ✅ Search bar */}
//         <SearchBar
//           searchTerm={searchTerm}
//           setSearchTerm={setSearchTerm}
//           onSearch={handleSearch}
//         />

//         {/* ✅ Gradient text description */}
//         <div
//           className="text-[23.35px] text-justify font-poppins font-normal leading-normal bg-gradient-to-b from-white/0 via-white/10 to-white/30 bg-clip-text text-transparent"
//           style={{
//             WebkitBackgroundClip: "text",
//             WebkitTextFillColor: "transparent",
//           }}
//         >
//           AI-driven search is reshaping the digital landscape, offering an
//           ever-evolving and sophisticated approach to information retrieval.
//           With each interaction, these systems learn and adapt, providing users
//           with a personalized and intuitive exploration of vast data landscapes.
//           As AI search technology continues to advance, it not only enhances
//           efficiency but also unlocks new dimensions of user-centric
//           experiences, ensuring that the quest for information is not just a
//           task but a journey of discovery tailored to individual preferences.
//           The future promises even more innovation, making AI search an
//           indispensable tool for navigating the complexities of the digital
//           realm. Precision at Every Query: Unleash the power of AI search's
//           accuracy and relevance, ensuring that each search query brings forth
//           precisely what you're looking for. Adaptive Intelligence in Action:
//           Experience a dynamic search journey as AI adapts to your preferences,
//           offering a tailored exploration that evolves with every interaction.
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SmartMatch;

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import SearchBar from "../custom-search/custom-search";

const SmartMatch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    const trimmed = searchTerm.trim();
    if (trimmed) {
      router.push(`/dashboard/smart-match/${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <div className="relative bg-black min-h-screen overflow-hidden">
      {/* ✅ Optimized Background image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/png/smart-match-bg.png"
          alt="Background Graphic"
          fill
          className="object-cover opacity-20 pointer-events-none"
          priority
        />
      </div>

      {/* ✅ Foreground content */}
      <div className="relative z-10 px-6 py-16 max-w-5xl mx-auto">
        {/* Heading */}
        <h1 className="font-poppins text-center font-extrabold text-4xl md:text-7xl text-white leading-[110.25%] mb-6">
          Search with{" "}
          <span className="inline-flex items-center gap-2">
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #70602C 0%, #D2BF91 50%, #70602C 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Seamless
            </span>
            <span className="flex items-center justify-center gap-2">
              <span>Power</span>
              <svg
                xmlns="http:www.w3.org/2000/svg"
                width="30"
                height="36"
                viewBox="0 0 30 36"
                fill="none"
              >
                <path
                  d="M13.9998 20.2695C13.9548 21.0195 12.9827 21.28 12.5688 20.653L10.1404 16.9723C9.60624 16.1633 8.89097 15.4899 8.05133 15.0054C7.21169 14.5208 6.27075 14.2386 5.3031 14.1809L0.903881 13.9174C0.153982 13.8723 -0.106523 12.9001 0.52039 12.4862L4.20055 10.0578C5.00944 9.52358 5.68279 8.80828 6.16721 7.96859C6.65165 7.12889 6.93384 6.18788 6.99144 5.22014L7.25469 0.820519C7.26377 0.656502 7.32441 0.499546 7.42796 0.372041C7.53151 0.24454 7.67268 0.152999 7.83134 0.110488C7.98999 0.0679769 8.15802 0.0766672 8.31145 0.13531C8.46488 0.193957 8.59587 0.299566 8.68574 0.43707L11.1141 4.11772C11.648 4.92655 12.3629 5.59994 13.2022 6.08454C14.0414 6.56915 14.982 6.85167 15.9493 6.90971L20.3506 7.17267C20.5146 7.18175 20.6716 7.24241 20.7991 7.34598C20.9266 7.44954 21.0181 7.59074 21.0606 7.74941C21.1031 7.90808 21.0945 8.07612 21.0358 8.22956C20.9772 8.383 20.8716 8.51401 20.7341 8.60388L17.054 11.0323C16.2453 11.5662 15.572 12.2811 15.0874 13.1204C14.6029 13.9598 14.3205 14.9004 14.2625 15.8678L13.9998 20.2695ZM24.9088 28.7483C24.9031 28.8467 24.8666 28.9408 24.8043 29.0172C24.7421 29.0936 24.6574 29.1484 24.5623 29.1739C24.4671 29.1994 24.3663 29.1943 24.2742 29.1592C24.1822 29.1242 24.1035 29.061 24.0494 28.9786L22.5925 26.7707C21.942 25.7867 20.8681 25.1666 19.6908 25.0952L17.0504 24.9373C16.9521 24.9316 16.858 24.895 16.7816 24.8328C16.7052 24.7706 16.6504 24.6858 16.6249 24.5907C16.5994 24.4955 16.6045 24.3947 16.6396 24.3026C16.6746 24.2105 16.7378 24.1318 16.8201 24.0777L19.0278 22.6208C19.5131 22.3004 19.9172 21.8714 20.208 21.3677C20.4987 20.864 20.6682 20.2995 20.703 19.7189L20.8607 17.0783C20.8664 16.98 20.9029 16.8859 20.9651 16.8095C21.0274 16.7331 21.1121 16.6783 21.2072 16.6528C21.3024 16.6273 21.4032 16.6324 21.4952 16.6675C21.5873 16.7025 21.666 16.7657 21.7201 16.848L23.177 19.056C23.4974 19.5414 23.9264 19.9456 24.4301 20.2364C24.9337 20.5272 25.4982 20.6967 26.0787 20.7315L28.7191 20.8894C28.8174 20.8951 28.9115 20.9317 28.9879 20.9939C29.0643 21.0561 29.1191 21.1408 29.1446 21.236C29.1701 21.3312 29.165 21.432 29.1299 21.5241C29.0949 21.6161 29.0317 21.6948 28.9494 21.749L26.7417 23.2059C26.2564 23.5263 25.8523 23.9553 25.5615 24.459C25.2708 24.9627 25.1013 25.5272 25.0665 26.1077L24.9088 28.7483ZM10.7488 34.8882C10.7441 34.9531 10.7193 35.015 10.6778 35.0651C10.6364 35.1153 10.5803 35.1513 10.5175 35.1682C10.4546 35.185 10.388 35.1819 10.3271 35.1591C10.2661 35.1364 10.2137 35.0952 10.1772 35.0413L9.20628 33.5708C8.77295 32.9132 8.05613 32.4993 7.27006 32.4527L5.51121 32.3471C5.44629 32.3424 5.38445 32.3176 5.33427 32.2762C5.28409 32.2347 5.24807 32.1787 5.23123 32.1158C5.21438 32.0529 5.21754 31.9864 5.24026 31.9254C5.26299 31.8644 5.30416 31.812 5.35804 31.7755L6.82843 30.8046C7.15243 30.5909 7.42214 30.3047 7.61618 29.9685C7.81022 29.6324 7.92322 29.2557 7.94623 28.8682L8.05176 27.1092C8.05643 27.0443 8.08122 26.9824 8.12267 26.9322C8.16412 26.8821 8.22018 26.846 8.28304 26.8292C8.34591 26.8124 8.41246 26.8155 8.47345 26.8383C8.53444 26.861 8.58683 26.9022 8.62334 26.956L9.59424 28.4266C9.80789 28.7507 10.0941 29.0204 10.4302 29.2145C10.7663 29.4086 11.143 29.5216 11.5305 29.5447L13.2872 29.6508C13.3521 29.6555 13.414 29.6803 13.4642 29.7218C13.5143 29.7632 13.5504 29.8193 13.5672 29.8822C13.584 29.945 13.5809 30.0116 13.5582 30.0726C13.5354 30.1336 13.4943 30.186 13.4404 30.2225L11.97 31.1934C11.3125 31.6267 10.8987 32.3436 10.8522 33.1297L10.7488 34.8882Z"
                  fill="url(#paint0_linear_5431_7546)"
                />
                <defs>
                  <linearGradient
                    id="paint0_linear_5431_7546"
                    x1="9.91771"
                    y1="-0.448555"
                    x2="18.8621"
                    y2="32.9323"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#70602C" />
                    <stop
                      offset="0.5"
                      stop-color="#D2BF91"
                      stop-opacity="0.976471"
                    />
                    <stop offset="1" stop-color="#70602C" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </span>
        </h1>

        {/* Search Bar */}
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onSearch={handleSearch}
        />

        {/* Paragraph with escaped apostrophes */}
        <div
          className="text-[23.35px] text-justify font-poppins font-normal leading-normal bg-gradient-to-b from-white/0 via-white/10 to-white/30 bg-clip-text text-transparent mt-8"
          style={{
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          AI-driven search is reshaping the digital landscape, offering an
          ever-evolving and sophisticated approach to information retrieval.
          With each interaction, these systems learn and adapt, providing users
          with a personalized and intuitive exploration of vast data landscapes.
          As AI search technology continues to advance, it not only enhances
          efficiency but also unlocks new dimensions of user-centric
          experiences, ensuring that the quest for information is not just a
          task but a journey of discovery tailored to individual preferences.
          The future promises even more innovation, making AI search an
          indispensable tool for navigating the complexities of the digital
          realm. Precision at Every Query: Unleash the power of AI
          search&rsquo;s accuracy and relevance, ensuring that each search query
          brings forth precisely what you&rsquo;re looking for. Adaptive
          Intelligence in Action: Experience a dynamic search journey as AI
          adapts to your preferences, offering a tailored exploration that
          evolves with every interaction.
        </div>
      </div>
    </div>
  );
};

export default SmartMatch;
