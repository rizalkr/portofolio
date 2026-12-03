import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectOriginBadge } from "@/components/project-origin-badge";
import type { ProjectOrigin } from "@/lib/projects";

export const SLIDE_COUNT = 4;

export function WorkloopSlides({
  project,
  activeSlide,
}: {
  project: { title: string; origin: ProjectOrigin };
  activeSlide: number;
}) {
  return (
    <div className="p-8 md:p-12">
      {activeSlide === 0 && (
        <div className="flex flex-col gap-6">
          <div>
            <h2 className="text-3xl font-heading font-extrabold text-primary mb-4">
              {project.title}
            </h2>
            <div className="flex flex-wrap gap-2">
              <ProjectOriginBadge origin={project.origin} variant="slide" />
              <Badge variant="secondary" className="font-mono">Next.js 15</Badge>
              <Badge variant="secondary" className="font-mono">Drizzle + Supabase</Badge>
              <Badge variant="secondary" className="font-mono">Cloudflare R2</Badge>
              <Badge variant="secondary" className="font-mono">Human-in-the-Loop AI</Badge>
              <Badge variant="secondary" className="font-mono">AES-256-GCM BYOK</Badge>
              <Badge variant="secondary" className="font-mono">66 REST/SSE APIs</Badge>
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-primary">Workloop</strong> is an AI-integrated
            personal todo, recurring schedule, and versioned deliverable revision
            workspace live at{" "}
            <code className="font-mono text-xs text-primary">workloop.my.id</code>{" "}
            with instant Zero-Config Preview Mode. Built API-first on Next.js 15 and
            Supabase, it combines a streaming SSE{" "}
            <strong className="text-primary">Human-in-the-Loop AI Drawer</strong>{" "}
            (powered by editable Draft Confirmation Cards and the standalone{" "}
            <strong className="text-primary">Workloop AI Service</strong> or
            encrypted user BYOK providers) with zero-login stakeholder portals and
            direct Cloudflare R2 attachments.
          </p>
        </div>
      )}

      {activeSlide === 1 && (
        <div className="flex flex-col gap-6">
          <h3 className="text-xl font-heading font-bold text-primary">
            System Architecture
          </h3>
          <div className="w-full bg-muted/30 rounded-xl flex flex-col items-center justify-center border border-border relative shadow-inner p-8">
            <div className="absolute inset-0 opacity-10 rounded-xl bg-[radial-gradient(ellipse_at_center,hsl(var(--primary))_0%,transparent_70%)]" />
            <div className="z-10 w-full max-w-md space-y-3">
              <div className="p-4 border border-border bg-card rounded-lg text-center shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                <span className="font-mono text-sm font-bold text-primary block mb-1">
                  Workspace UI &amp; Stakeholder Portals (Next.js 15 + React 19)
                </span>
                <span className="text-xs text-muted-foreground">
                  /today Bento, 6-stage /board, versioned revision rounds (v1, v2), zero-login /p/[token] &amp; /r/[token] portals
                </span>
              </div>
              <div className="flex justify-center font-mono text-muted-foreground text-xs">
                ↓ Auth, RLS &amp; Rate-Limited Gateway ↓
              </div>
              <div className="p-4 border border-border bg-card rounded-lg text-center shadow-sm">
                <span className="font-mono text-sm font-bold text-primary block mb-1">
                  API-First Backend &amp; Auth (66 Endpoints / 17 Tables)
                </span>
                <span className="text-xs text-muted-foreground">
                  Supabase RLS, scoped wl_live_ API keys, scrypt PIN + 12h HMAC-SHA256 cookies, hybrid Upstash Redis rate limiting
                </span>
              </div>
              <div className="flex justify-center font-mono text-muted-foreground text-xs">
                ↓ Direct Storage &amp; Background Cron ↓
              </div>
              <div className="p-4 border border-border bg-card rounded-lg text-center shadow-sm">
                <span className="font-mono text-sm font-bold text-primary block mb-1">
                  Direct-to-R2 Storage &amp; Scheduled Automation
                </span>
                <span className="text-xs text-muted-foreground">
                  300s presigned PUT / 900s GET + HeadObject verification, pg_cron schedules &amp; digests, FCM Web Push + Resend/Brevo email
                </span>
              </div>
              <div className="flex justify-center font-mono text-muted-foreground text-xs">
                ↓ Streaming SSE &amp; Draft Gate ↓
              </div>
              <div className="p-4 border border-border bg-card rounded-lg text-center shadow-sm">
                <span className="font-mono text-sm font-bold text-primary block mb-1">
                  Human-in-the-Loop AI Drawer &amp; BYOK Gateway
                </span>
                <span className="text-xs text-muted-foreground">
                  Streaming SSE, editable Draft Confirmation Cards (zero automatic DB writes), AES-256-GCM BYOK + SSRF guard, SFT feedback capture -&gt; Workloop AI Service
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSlide === 2 && (
        <div className="flex flex-col gap-6">
          <h3 className="text-xl font-heading font-bold text-primary">
            Key Specifications
          </h3>
          <div className="flex flex-col divide-y divide-border">
            {[
              { label: "API Surface", value: "44 Route Files (66 REST/SSE Endpoints)" },
              { label: "Database & Isolation", value: "17 Drizzle Tables + PostgreSQL RLS" },
              { label: "Stakeholder Portal Auth", value: "SHA-256 Token + scrypt PIN + 12h Cookie" },
              { label: "Attachment Pipeline", value: "Direct Cloudflare R2 Presigned PUT/GET" },
              { label: "AI Safety & BYOK", value: "Draft Approval Cards + AES-256-GCM Keys" },
              { label: "Demo & Verification", value: "Zero-Config Preview + Native node:test CI" },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center py-3.5">
                <span className="font-mono text-muted-foreground text-sm">{label}</span>
                <span className="font-mono text-sm font-semibold text-primary text-right max-w-[55%]">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSlide === 3 && (
        <div className="flex flex-col gap-6">
          <h3 className="text-xl font-heading font-bold text-primary text-center">
            Resources
          </h3>
          <div className="flex flex-col gap-3 max-w-xs mx-auto w-full pt-4">
            <Button variant="default" className="w-full font-mono font-bold tracking-wide" asChild>
              <a
                href="https://www.workloop.my.id"
                target="_blank"
                rel="noreferrer"
              >
                Launch Live App
              </a>
            </Button>
            <Button
              variant="outline"
              className="w-full font-mono font-bold tracking-wide border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              asChild
            >
              <a
                href="https://github.com/rizalkr/workloop"
                target="_blank"
                rel="noreferrer"
              >
                View Web Source on GitHub
              </a>
            </Button>
            <Button
              variant="outline"
              className="w-full font-mono font-bold tracking-wide border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              asChild
            >
              <a
                href="https://github.com/rizalkr/workloop-ai-service"
                target="_blank"
                rel="noreferrer"
              >
                View AI Service Repo
              </a>
            </Button>
            <Button
              variant="outline"
              className="w-full font-mono font-bold tracking-wide border-border text-foreground hover:border-primary hover:text-primary transition-colors"
              asChild
            >
              <Link href="/blog/workloop-part-1-architecture">
                Read Engineering Case Study (Part 1)
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
