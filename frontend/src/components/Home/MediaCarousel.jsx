const MediaCarousel = ({ media, postId }) => {
  if (!media || media.length === 0) return null;

  return (
    <div className="carousel w-full rounded-lg mt-4">
      {media.map((mediaItem, index) => {
        const slideId = `post${postId}-slide${index}`;

        return (
          <div
            id={slideId}
            key={mediaItem.id || index}
            className="carousel-item w-full relative"
          >
            {mediaItem.type === "image" ? (
              <img
                src={mediaItem.url}
                className="w-full h-[300px] object-cover rounded-lg"
                alt={`Slide ${index + 1}`}
              />
            ) : mediaItem.type === "video" ? (
              <video
                controls
                className="w-full h-[300px] object-cover rounded-lg"
              >
                <source src={mediaItem.url} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : null}

            {/* Navigation buttons */}
            {media.length > 1 && (
              <div className="absolute flex justify-between w-full px-4 top-1/2 -translate-y-1/2">
                <a
                  href={`#post${postId}-slide${(index - 1 + media.length) % media.length}`}
                  className="btn btn-circle btn-sm"
                >
                  ❮
                </a>
                <a
                  href={`#post${postId}-slide${(index + 1) % media.length}`}
                  className="btn btn-circle btn-sm"
                >
                  ❯
                </a>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MediaCarousel;
