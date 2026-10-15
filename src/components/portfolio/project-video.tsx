import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/data/portfolio";

export function ProjectVideo({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!project.video) return null;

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

  return (
    <div className="relative h-full w-full">
      <video
        ref={videoRef}
        className="h-full w-full object-contain"
        poster={project.thumbnail}
        playsInline
        preload="none"
        controlsList="nodownload nofullscreen noremoteplayback"
        disablePictureInPicture
        disableRemotePlayback
        onContextMenu={(event) => event.preventDefault()}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        aria-label={`${project.title} video`}
      >
        {project.videoWebm && <source src={project.videoWebm} type="video/webm" />}
        <source src={project.video} type="video/mp4" />
      </video>
      <Button
        variant="ghost"
        className="absolute inset-0 h-full w-full rounded-none bg-transparent p-0 hover:bg-transparent"
        aria-label={`${playing ? "Pause" : "Play"} ${project.title}`}
        title={`${playing ? "Pause" : "Play"} ${project.title}`}
        onClick={togglePlayback}
        onContextMenu={(event) => event.preventDefault()}
      />
      {failed && <p role="alert" className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm text-foreground">Unable to play video. Please try again.</p>}
    </div>
  );
}