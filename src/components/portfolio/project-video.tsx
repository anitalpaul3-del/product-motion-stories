import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Play, X } from "lucide-react";
import type { Project } from "@/data/portfolio";

function VideoLightbox({ project, onClose }: { project: Project; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    setFailed(false);
    if (video.paused) {
      try {
        await video.play();
      } catch {
        setFailed(true);
      }
    } else {
      video.pause();
    }
  }

  const retryAutoplayRef = useRef(true);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const video = videoRef.current;
    if (video) video.play().catch(() => setFailed(true));
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      video?.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 p-4 backdrop-blur-md md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} video player`}
      onClick={onClose}
    >
      <button
        type="button"
        className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-border bg-nav/90 text-foreground transition-colors hover:bg-primary hover:text-primary-foreground md:right-8 md:top-8"
        aria-label="Close video"
        onClick={onClose}
      >
        <X size={20} />
      </button>
      <div
        className="relative w-full max-w-6xl"
        onClick={(event) => event.stopPropagation()}
      >
        <video
          ref={videoRef}
          className="max-h-[80vh] w-full cursor-pointer rounded-lg border border-border bg-secondary object-contain md:max-h-[85vh]"
          poster={project.thumbnail}
          playsInline
          preload="metadata"
          controlsList="nodownload nofullscreen noremoteplayback"
          disablePictureInPicture
          disableRemotePlayback
          onContextMenu={(event) => event.preventDefault()}
          onLoadedMetadata={() => {
            const video = videoRef.current;
            if (retryAutoplayRef.current && video) {
              retryAutoplayRef.current = false;
              if (video.paused) video.play().catch(() => setFailed(true));
            }
          }}
          onPlaying={() => setFailed(false)}
          onPlay={() => {
            setPlaying(true);
            setFailed(false);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onClick={togglePlayback}
          aria-label={`${project.title} video`}
        >
          {project.videoWebm && <source src={project.videoWebm} type="video/webm" />}
          <source src={project.video} type="video/mp4" />
        </video>
        {!playing && !failed && (
          <button
            type="button"
            className="pointer-events-none absolute inset-0 grid place-items-center"
            aria-hidden="true"
            tabIndex={-1}
          >
            <span className="grid size-16 place-items-center rounded-full border border-border bg-nav/70 backdrop-blur">
              <Play size={26} className="translate-x-[1px] fill-current" />
            </span>
          </button>
        )}
        <button
          type="button"
          className="absolute inset-0 h-full w-full rounded-lg bg-transparent"
          aria-label={playing ? `Pause ${project.title}` : `Play ${project.title}`}
          onClick={togglePlayback}
        />
        {failed && (
          <p role="alert" className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm text-foreground">
            Unable to play video. Please try again.
          </p>
        )}
      </div>
    </div>,
    document.body
  );
}

export function ProjectVideo({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);

  if (!project.video) return null;

  return (
    <>
      <button
        type="button"
        className="group/media relative block h-full w-full cursor-pointer"
        aria-label={`Open ${project.title} video`}
        onClick={() => setOpen(true)}
      >
        <img
          src={project.thumbnail}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-contain"
        />
        <span className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="grid size-14 place-items-center rounded-full border border-border bg-nav/70 text-foreground backdrop-blur transition-transform duration-300 group-hover/media:scale-110">
            <Play size={22} className="translate-x-[1px] fill-current" />
          </span>
        </span>
      </button>
      {open && <VideoLightbox project={project} onClose={() => setOpen(false)} />}
    </>
  );
}
