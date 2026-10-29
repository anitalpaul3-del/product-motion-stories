import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, LoaderCircle, Sparkles, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { getProject } from "@/data/portfolio";
import { projectBriefSchema, recommendationSchema, type RecommendationResult } from "@/lib/portfolio-recommendations";

export function ProjectFinder() {
  const [open, setOpen] = useState(false);
  const [brief, setBrief] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const abort = useRef<AbortController | null>(null);
  useEffect(() => () => abort.current?.abort(), []);

  function stop() {
    abort.current?.abort();
    abort.current = null;
    setBusy(false);
    setError("");
    setMessage("Request stopped. Your brief is still here.");
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const input = projectBriefSchema.safeParse({ brief });
    if (!input.success) { setError(input.error.issues[0]?.message ?? "Please describe your project."); return; }
    const controller = new AbortController();
    abort.current = controller;
    setBusy(true); setError(""); setResult(null); setMessage("Finding relevant work…");
    try {
      const response = await fetch("/api/recommendations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(input.data), signal: controller.signal });
      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.error ?? "Recommendations are temporarily unavailable.");
      }
      if (!response.body) throw new Error("No recommendations were received.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let pending = "";
      let completed = false;
      const consume = (line: string) => {
        if (controller.signal.aborted) return;
        if (!line.trim()) return;
        const event = JSON.parse(line);
        if (event.type === "result") { setResult(recommendationSchema.parse(event.data)); setMessage(""); completed = true; }
        if (event.type === "error") throw new Error(event.message);
        if (event.type === "empty") { setMessage(event.message); completed = true; }
        if (event.type === "status") setMessage(event.message);
      };
      while (true) {
        const chunk = await reader.read();
        if (chunk.done) break;
        pending += decoder.decode(chunk.value, { stream: true });
        const lines = pending.split("\n"); pending = lines.pop() ?? "";
        lines.forEach(consume);
      }
      pending += decoder.decode(); consume(pending);
      if (!completed) throw new Error("The connection ended before recommendations were ready.");
    } catch (err) {
      if (abort.current === controller) {
        if (controller.signal.aborted) setMessage("Request stopped. Your brief is still here.");
        else { setError(err instanceof Error ? err.message : "Recommendations are temporarily unavailable."); setMessage(""); }
      }
    } finally { if (abort.current === controller) { abort.current = null; setBusy(false); } }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next && busy) stop(); setOpen(next); }}>
      <DialogTrigger asChild>
        <Button className="project-finder-launch shadow-nav" size="lg"><Sparkles /> Find relevant work</Button>
      </DialogTrigger>
      <DialogContent className="project-finder-dialog max-w-3xl overflow-y-auto border-border bg-background text-foreground">
        <DialogHeader className="pr-6 text-left">
          <p className="section-label text-primary">Ultimate Visual · Project match</p>
          <DialogTitle className="mt-2 text-3xl leading-tight">What are you creating?</DialogTitle>
          <DialogDescription className="sr-only">AI-powered portfolio recommendations for your project brief.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <label htmlFor="project-brief" className="block text-sm font-medium">Your project brief</label>
          <Textarea id="project-brief" value={brief} onChange={(e) => setBrief(e.target.value)} disabled={busy} maxLength={3000} rows={5} placeholder="I’m launching a skincare brand and need a short, elegant product film for Instagram. Think clean lighting, close-up details, and a premium feel…" className="resize-y bg-secondary leading-relaxed" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-muted-foreground">{brief.length.toLocaleString()} / 3,000</span>
            {busy ? <Button key="stop" type="button" variant="outline" onClick={(event) => { event.preventDefault(); stop(); }}><Square /> Stop</Button> : <Button key="submit" type="submit"><Sparkles /> {result ? "Find new matches" : "Find my matches"}</Button>}
          </div>
        </form>
        <div aria-live="polite" aria-busy={busy}>
          {message && <p className="flex items-start gap-2 text-sm text-muted-foreground">{busy && <LoaderCircle className="mt-0.5 size-4 shrink-0 animate-spin" />}{message}</p>}
          {error && <p role="alert" className="border-l-2 border-destructive pl-3 text-sm text-destructive">{error}</p>}
          {result && <section className="mt-4 border-t border-border pt-5">
            <h2 className="text-xl font-semibold">Your portfolio matches</h2>
            <p className="mt-2 text-sm text-muted-foreground">{result.summary}</p>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {result.recommendations.map((match) => {
                const project = getProject(match.categorySlug, match.projectSlug);
                if (!project) return null;
                return <article key={`${match.categorySlug}/${match.projectSlug}`} className="min-w-0">
                  <Link to="/work/$category/$project" params={{ category: match.categorySlug, project: match.projectSlug }} onClick={() => setOpen(false)} className="group block" aria-label={`View ${project.title}`}>
                    {project.thumbnail && <img src={project.thumbnail} alt={project.title} className="aspect-video w-full rounded-md border border-border object-cover" />}
                    <h3 className="mt-3 flex items-start gap-2 text-base font-semibold group-hover:text-primary">{project.title}<ArrowUpRight className="mt-1 size-4 shrink-0" /></h3>
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{match.explanation}</p>
                </article>;
              })}
            </div>
          </section>}
        </div>
      </DialogContent>
    </Dialog>
  );
}