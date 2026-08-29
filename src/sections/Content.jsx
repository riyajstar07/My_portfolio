import { useEffect, useState } from "react";
import { contentData } from "../constants";
import TitleHeader from "../components/TitleHeader";

const Content = () => {
  const [activeTab, setActiveTab] = useState("photography");
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById("content");
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  // Handle keyboard navigation in fullscreen
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedImage) return;

      const activeContent = getActiveContent();
      const currentIndex = activeContent.findIndex(
        (item) =>
          item.imgPath === selectedImage.imgPath ||
          item.thumbnailPath === selectedImage.thumbnailPath
      );

      if (e.key === "ArrowRight") {
        const nextIndex = (currentIndex + 1) % activeContent.length;
        setSelectedImage(activeContent[nextIndex]);
      } else if (e.key === "ArrowLeft") {
        const prevIndex =
          (currentIndex - 1 + activeContent.length) % activeContent.length;
        setSelectedImage(activeContent[prevIndex]);
      } else if (e.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImage]);

  const getActiveContent = () => {
    switch (activeTab) {
      case "photography":
        return contentData.photography;
      case "cinematography":
        return contentData.cinematography;
      case "edits":
        return contentData.edits;
      default:
        return contentData.photography;
    }
  };

  const activeContent = getActiveContent();
  const isVideo = activeTab !== "photography";

  const handleImageClick = (item) => {
    if (!isVideo) {
      setSelectedImage(item);
      document.body.style.overflow = "hidden";
    }
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = "unset";
  };

  return (
    <>
      <section
        id="content"
        className="py-16 lg:py-24 px-4 md:px-8 lg:px-16 bg-black relative"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <TitleHeader title="My Creative Content" />
            <p className="text-gray-400 text-lg mt-4 mb-8">
              Follow me on Instagram for more creative work
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={contentData.instagram.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-pink-500/50 transition-all duration-300 transform hover:scale-105"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.117.6c-.79.263-1.473.557-2.115 1.194-.657.646-.945 1.35-1.207 2.145-.27.792-.47 1.66-.53 2.948C.032 8.333.017 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.529 2.94.231.802.481 1.41 1.172 2.05.646.657 1.35.947 2.146 1.207.822.272 1.702.472 2.979.529C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.261 2.939-.529.793-.262 1.41-.504 2.046-1.172.657-.646.945-1.35 1.207-2.145.272-.822.472-1.702.529-2.979.057-1.276.072-1.683.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.261-2.148-.529-2.94-.262-.793-.502-1.41-1.172-2.05-.646-.657-1.35-.945-2.145-1.207-.822-.27-1.702-.47-2.979-.53-1.277-.057-1.683-.072-4.947-.072zM12 2.163c3.259 0 3.667.01 4.947.072 1.195.05 1.842.238 2.274.395.571.216.978.465 1.406.893.428.428.677.835.893 1.406.157.432.345 1.079.395 2.274.06 1.28.072 1.688.072 4.947s-.01 3.667-.072 4.947c-.05 1.195-.238 1.842-.395 2.274-.216.571-.465.978-.893 1.406-.428.428-.835.677-1.406.893-.432.157-1.079.345-2.274.395-1.28.06-1.688.072-4.947.072s-3.667-.01-4.947-.072c-1.195-.05-1.842-.238-2.274-.395-.571-.216-.978-.465-1.406-.893-.428-.428-.677-.835-.893-1.406-.157-.432-.345-1.079-.395-2.274-.06-1.28-.072-1.688-.072-4.947s.01-3.667.072-4.947c.05-1.195.238-1.842.395-2.274.216-.571.465-.978.893-1.406.428-.428.835-.677 1.406-.893.432-.157 1.079-.345 2.274-.395 1.28-.06 1.688-.072 4.947-.072z" />
                  <circle cx="12" cy="12" r="3.065" />
                </svg>
                @{contentData.instagram.handle}
              </a>

              <a
                href={contentData.youtube.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-105"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.13C19.58 3.7 12 3.7 12 3.7s-7.58 0-9.38.37A3.02 3.02 0 0 0 .5 6.2C.13 8 0 10.03 0 12s.13 4 .5 5.8a3.02 3.02 0 0 0 2.12 2.13c1.8.37 9.38.37 9.38.37s7.58 0 9.38-.37a3.02 3.02 0 0 0 2.12-2.13c.37-1.8.5-3.83.5-5.8s-.13-4-.5-5.8ZM9.75 15.5V8.5l6.5 3.5-6.5 3.5Z"/>
                </svg>
                YouTube
              </a>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {["photography", "cinematography", "edits"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-purple-500/50"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Content Gallery */}
          <div
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {activeContent.map((item) => (
              <div
                key={item.id}
                className={`group relative rounded-xl overflow-hidden bg-gray-900 transition-all duration-300 ${
                  !isVideo
                    ? "cursor-pointer hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105"
                    : "hover:shadow-2xl hover:shadow-purple-500/30 transform hover:scale-105"
                }`}
                onClick={() => handleImageClick(item)}
              >
                {/* Image/Video Thumbnail */}
                <div className="relative aspect-square bg-gray-800 overflow-hidden">
                  <img
                    src={
                      isVideo ? item.thumbnailPath : item.imgPath
                    }
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-300"
                  />

                  {/* Overlay with enhanced effects */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
                    {isVideo ? (
                      <svg
                        className="w-16 h-16 text-white drop-shadow-lg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    ) : (
                      <div className="flex flex-col items-center gap-3">
                        <svg
                          className="w-12 h-12 text-white drop-shadow-lg"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                          />
                        </svg>
                        <p className="text-white text-sm font-semibold">
                          Click to view
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Content Info */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="mt-16 text-center">
            <p className="text-gray-400 mb-4">
              Want to see all my creative work?
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={contentData.instagram.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-pink-500/50 transition-all duration-300 transform hover:scale-105"
              >
                Visit My Instagram
              </a>
              <a
                href={contentData.youtube.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-105"
              >
                Watch on YouTube
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Modal/Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          {/* Close Button */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/20 hover:bg-white/40 transition-all text-white hover:scale-110"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Main Image Container */}
          <div
            className="relative max-w-4xl max-h-[85vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.imgPath}
              alt={selectedImage.title}
              className="w-full h-full object-contain rounded-lg"
            />

            {/* Image Counter */}
            <div className="absolute bottom-4 left-4 bg-black/60 px-4 py-2 rounded-lg text-white text-sm">
              {getActiveContent().findIndex(
                (item) => item.imgPath === selectedImage.imgPath
              ) + 1}{" "}
              / {getActiveContent().length}
            </div>

            {/* Navigation Arrows */}
            <div className="hidden md:flex gap-4 absolute top-1/2 -translate-y-1/2 w-full px-4 justify-between pointer-events-none">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const currentIndex = getActiveContent().findIndex(
                    (item) => item.imgPath === selectedImage.imgPath
                  );
                  const prevIndex =
                    (currentIndex - 1 + getActiveContent().length) %
                    getActiveContent().length;
                  setSelectedImage(getActiveContent()[prevIndex]);
                }}
                className="pointer-events-auto p-3 rounded-full bg-white/20 hover:bg-white/40 transition-all text-white hover:scale-110"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const currentIndex = getActiveContent().findIndex(
                    (item) => item.imgPath === selectedImage.imgPath
                  );
                  const nextIndex =
                    (currentIndex + 1) % getActiveContent().length;
                  setSelectedImage(getActiveContent()[nextIndex]);
                }}
                className="pointer-events-auto p-3 rounded-full bg-white/20 hover:bg-white/40 transition-all text-white hover:scale-110"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* Image Title and Description */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/50 to-transparent p-6 rounded-b-lg text-white">
              <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
              <p className="text-gray-300">{selectedImage.description}</p>
              <p className="text-sm text-gray-400 mt-3">
                💡 Tip: Use arrow keys to navigate on desktop, or tap the arrows
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Content;
