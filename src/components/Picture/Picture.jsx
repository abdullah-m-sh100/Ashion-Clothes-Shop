// Renders a photo imported with one of the presets in vite.config.js.
// `priority` is for the one photo that matters most when the page opens;
// `eager` is for other photos that are visible straight away.
const Picture = ({
  image,
  sizes,
  alt = "",
  priority = false,
  eager = priority,
  ...imgProps
}) => {
  return (
    <picture>
      {Object.entries(image.sources).map(([format, srcSet]) => (
        <source
          key={format}
          type={`image/${format}`}
          srcSet={srcSet}
          sizes={sizes}
        />
      ))}
      <img
        src={image.img.src}
        width={image.img.w}
        height={image.img.h}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        // "async" lets the page paint first, which makes photos that are already
        // in the cache blink when a page opens
        decoding={eager ? "sync" : "async"}
        {...imgProps}
      />
    </picture>
  );
};

export default Picture;
