import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';

interface GalleryImage {
  url: string;
  caption: string;
}

export const ProjectGallery: React.FC<{ images: GalleryImage[] }> = ({ images }) => {
  const [selected, setSelected] = useState<GalleryImage | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {images.map((item, idx) => (
          <figure
            key={item.url + idx}
            className={`group relative overflow-hidden rounded-3xl border border-theme bg-theme-surface ${
              idx === 0 && images.length % 2 === 1 ? 'md:col-span-2' : ''
            }`}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={item.url}
                alt={item.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <button
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`Enlarge gallery image: ${item.caption}`}
                data-cursor="hover"
                className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-md border border-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
            <figcaption className="px-6 py-4 text-xs sm:text-sm text-theme-secondary border-t border-theme">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full overflow-hidden rounded-3xl border border-white/15 bg-[#141414]"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white hover:bg-[#9B5CFF] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selected.url}
                alt={selected.caption}
                className="w-full max-h-[78vh] object-contain bg-black"
              />
              <p className="px-6 py-4 text-sm text-neutral-300">{selected.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
