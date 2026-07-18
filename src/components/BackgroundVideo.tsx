import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface BackgroundVideoProps {
  src: string;
  className?: string;
}

export function BackgroundVideo({ src, className = '' }: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canPlay, setCanPlay] = useState(false);
  const currentTarget = useRef(0);
  const seekPending = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const doSeek = () => {
      if (video.seeking) {
        seekPending.current = true;
        return;
      }
      video.currentTime = currentTarget.current;
      seekPending.current = false;
    };

    const handleSeeked = () => {
      if (seekPending.current) {
        doSeek();
      }
    };

    video.addEventListener('seeked', handleSeeked);
    return () => {
      video.removeEventListener('seeked', handleSeeked);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    const onCanPlay = () => setCanPlay(true);
    video.addEventListener('canplay', onCanPlay);
    video.addEventListener('loadeddata', onCanPlay);

    if (Hls.isSupported() && !src.endsWith('.mp4')) {
      hls = new Hls({
        maxBufferLength: 120,
        maxMaxBufferLength: 600,
        maxBufferSize: 20 * 1024 * 1024,
        startPosition: 0,
        capLevelToPlayerSize: false,
        startLevel: -1,
        autoStartLoad: true
      });

      hls.loadSource(src);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, (event, data) => {
        const maxLevel = data.levels.length - 1;
        hls!.currentLevel = maxLevel;
        hls!.startLevel = maxLevel;
      });

      hls.on(Hls.Events.FRAG_BUFFERED, () => {
        if (video.duration) {
          const bufferedEnd = video.buffered.length > 0 ? video.buffered.end(video.buffered.length - 1) : 0;
          setProgress(Math.round((bufferedEnd / video.duration) * 100));
        }
      });
    } else {
      // Fallback for Safari native HLS or direct MP4
      video.src = src;
      video.load();
      video.addEventListener('progress', () => {
        if (video.duration) {
          const bufferedEnd = video.buffered.length > 0 ? video.buffered.end(video.buffered.length - 1) : 0;
          setProgress(Math.round((bufferedEnd / video.duration) * 100));
        }
      });
    }

    return () => {
      video.removeEventListener('canplay', onCanPlay);
      video.removeEventListener('loadeddata', onCanPlay);
      if (hls) {
        hls.destroy();
      }
    };
  }, [src]);

  useGSAP(() => {
    const video = videoRef.current;
    if (!video) return;

    const scroller = document.querySelector('#scroll-container');
    const trigger = document.querySelector('#scroll-content');
    
    if (scroller && trigger) {
      ScrollTrigger.create({
        trigger: trigger,
        scroller: scroller,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          if (video.duration) {
            currentTarget.current = self.progress * video.duration;
            
            if (!video.seeking) {
              video.currentTime = currentTarget.current;
            } else {
              seekPending.current = true;
            }
          }
        }
      });
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!wrapperRef.current) return;
      const moveX = (e.clientX / window.innerWidth) * 2 - 1;
      const moveY = (e.clientY / window.innerHeight) * 2 - 1;
      
      gsap.to(wrapperRef.current, {
        x: moveX * -30,
        y: moveY * -30,
        duration: 1,
        ease: 'power2.out'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, { scope: wrapperRef, dependencies: [] });

  return (
    <>
      {!canPlay && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
          <p className="text-white text-2xl font-sans">Loading... {progress}%</p>
        </div>
      )}
      <div 
        className={`fixed top-0 left-0 w-full h-full z-0 scale-[1.05] origin-center ${className}`} 
        ref={wrapperRef}
      >
        <video 
          ref={videoRef}
          className="w-full h-full object-cover scale-[1.35]" 
          muted 
          playsInline 
          preload="auto"
        />
        <div className="absolute inset-0 bg-black/40 z-10" />
      </div>
    </>
  );
}
