import { useRef, useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function Gallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered || isDragging) return;
    
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;
    
    const scroll = () => {
      if (scrollContainer) {
        scrollContainer.scrollLeft += 1;
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationFrameId = requestAnimationFrame(scroll);
    };

    animationFrameId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered, isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    if (!scrollRef.current) return;
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setIsHovered(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const gridImages = [
    {
      src: "/foto-igreja.jpeg",
      alt: "Pr. Souza e Pra. Deize",
      className: "md:col-span-2 md:row-span-2",
      imgClass: "object-[50%_25%]"
    },
    {
      src: "/foto-extra.jpeg",
      alt: "Construção do Templo",
      className: "md:col-span-1 md:row-span-1",
      imgClass: "object-[50%_25%]"
    },
    {
      src: "/foto-familia.jpeg",
      alt: "Família Pastoral",
      className: "md:col-span-1 md:row-span-1",
      imgClass: "object-[50%_25%]"
    }
  ];

  const carouselVideos = [
    {
      src: "/video-atividades.mp4",
      alt: "Atividades da Igreja"
    },
    {
      src: "/video-momentos.mp4",
      alt: "Momentos do Ministério"
    },
    {
      src: "/video-aconselhamento.mp4",
      alt: "Aconselhamento"
    }
  ];

  return (
    <section id="galeria" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold-500 text-sm font-medium tracking-[0.2em] uppercase mb-4 block"
          >
            Recentes
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-light"
          >
            Ministério Atualmente
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px] mb-8 md:mb-12">
          {gridImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative group overflow-hidden rounded-xl ${img.className}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${img.imgClass || ''}`}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white font-serif italic text-xl tracking-wide px-4 text-center">
                  {img.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Carousel de Vídeos */}
        <div className="relative w-full py-4">
          <div
            ref={scrollRef}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={() => setIsHovered(true)}
            onTouchEnd={() => setIsHovered(false)}
            className="flex gap-4 md:gap-6 overflow-x-auto w-full cursor-grab active:cursor-grabbing [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {[...carouselVideos, ...carouselVideos, ...carouselVideos, ...carouselVideos].map((video, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-xl w-[280px] md:w-[400px] h-[250px] shrink-0"
              >
                <video
                  src={video.src}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  autoPlay
                  loop
                  muted
                  playsInline
                  draggable={false}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
                  <span className="text-white font-serif italic text-xl tracking-wide px-4 text-center">
                    {video.alt}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
