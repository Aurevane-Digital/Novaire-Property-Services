import { useEffect, useRef } from 'react';

interface BackgroundVideoProps {
  src: string;
  poster: string;
  preload?: 'auto' | 'metadata' | 'none';
}

export function BackgroundVideo({
  src,
  poster,
  preload = 'auto',
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.muted = true;
    videoEl.defaultMuted = true;

    // Respect user reduced-motion preference on mobile/desktop
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tryPlay = () => {
      const playPromise = videoEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay may be deferred by browser power-saving policies; poster remains visible.
        });
      }
    };

    let inView = false;

    const syncPlayback = () => {
      if (inView && !document.hidden) {
        tryPlay();
      } else if (!videoEl.paused) {
        videoEl.pause();
      }
    };

    const onVisibilityChange = () => {
      syncPlayback();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (typeof IntersectionObserver === 'undefined') {
      inView = true;
      syncPlayback();
      return () => {
        document.removeEventListener('visibilitychange', onVisibilityChange);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        syncPlayback();
      },
      {
        rootMargin: '80px 0px',
        threshold: 0.01,
      }
    );

    observer.observe(videoEl);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer.disconnect();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      loop
      playsInline
      preload={preload}
      disableRemotePlayback
      poster={poster}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full object-cover pointer-events-none [transform:translate3d(0,0,0)] [backface-visibility:hidden]"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
