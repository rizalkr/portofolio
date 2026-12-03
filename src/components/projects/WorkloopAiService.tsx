import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectOriginBadge } from "@/components/project-origin-badge";
import type { ProjectOrigin } from "@/lib/projects";

export const SLIDE_COUNT = 4;

export function WorkloopAiServiceSlides({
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
              <Badge variant="secondary" className="font-mono">Qwen2.5-7B QLoRA</Badge>
              <Badge variant="secondary" className="font-mono">vLLM Multi-LoRA</Badge>
              <Badge variant="secondary" className="font-mono">6 HITL Tools</Badge>
              <Badge variant="secondary" className="font-mono">SSE Protocol</Badge>
              <Badge variant="secondary" className="font-mono">HF PEFT Eval</Badge>
              <Badge variant="secondary" className="font-mono">SFT Flywheel</Badge>
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-primary">Workloop AI Service</strong> is the
            domain-specialized tool-calling inference engine behind Workloop&apos;s
            AI Drawer, keeping QLoRA adapters unmerged so one{" "}
            <code className="font-mono text-xs text-primary">Qwen2.5-7B-Instruct</code>{" "}
            base model in VRAM serves <strong className="text-primary">workloop</strong>,{" "}
            <strong className="text-primary">kosera</strong>, and{" "}
            <strong className="text-primary">portfolio</strong> simultaneously.
            Built with strict 3-read and 3-write-draft Human-in-the-Loop schemas,
            held-out plus unseen OOD benchmarking drives an automated{" "}
            <code className="font-mono text-xs text-primary">ai_feedback -&gt; sft_v2</code>{" "}
            retraining flywheel.
          </p>
        </div>
      )}

      {activeSlide === 1 && (
        <div className="flex flex-col gap-6">
          <h3 className="text-xl font-heading font-bold text-primary">
            Training, Multi-LoRA &amp; Flywheel Architecture
          </h3>
          <div className="w-full bg-muted/30 rounded-xl flex flex-col items-center justify-center border border-border relative shadow-inner p-8">
            <div className="absolute inset-0 opacity-10 rounded-xl bg-[radial-gradient(ellipse_at_center,hsl(var(--primary))_0%,transparent_70%)]" />
            <div className="z-10 w-full max-w-md space-y-3">
              <div className="p-4 border border-border bg-card rounded-lg text-center shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
                <span className="font-mono text-sm font-bold text-primary block mb-1">
                  Leakage-Free SFT Dataset (datasets/sft_v1)
                </span>
                <span className="text-xs text-muted-foreground">
                  750 validated multi-turn dialogues (630/60/60, seed 42, UTC+7) across 9 categories with 3 read + 3 write-draft tool schemas
                </span>
              </div>
              <div className="flex justify-center font-mono text-muted-foreground text-xs">
                ↓ Unsloth + TRL SFTTrainer ↓
              </div>
              <div className="p-4 border border-border bg-card rounded-lg text-center shadow-sm">
                <span className="font-mono text-sm font-bold text-primary block mb-1">
                  4-Bit QLoRA Training (Qwen2.5-7B-Instruct)
                </span>
                <span className="text-xs text-muted-foreground">
                  r=16, lora_alpha=32, train_on_responses_only on NVIDIA L4 (58.53 min, best_eval_loss 0.1317 at checkpoint-80)
                </span>
              </div>
              <div className="flex justify-center font-mono text-muted-foreground text-xs">
                ↓ Unmerged Adapter Routing ↓
              </div>
              <div className="p-4 border border-border bg-card rounded-lg text-center shadow-sm">
                <span className="font-mono text-sm font-bold text-primary block mb-1">
                  Shared-VRAM Multi-LoRA Serving (FastAPI / vLLM)
                </span>
                <span className="text-xs text-muted-foreground">
                  Single base model dynamically routes workloop, kosera, and portfolio LoRA adapters + stateful SSE &lt;tool_call&gt; prefix filter
                </span>
              </div>
              <div className="flex justify-center font-mono text-muted-foreground text-xs">
                ↓ Evaluation &amp; Production Capture ↓
              </div>
              <div className="p-4 border border-border bg-card rounded-lg text-center shadow-sm">
                <span className="font-mono text-sm font-bold text-primary block mb-1">
                  HF PEFT Eval &amp; Production SFT Flywheel
                </span>
                <span className="text-xs text-muted-foreground">
                  137 held-out probes + 26 unseen OOD WhatsApp prompts avoid Unsloth token-duplication glitches; production ai_feedback exports into sft_v2
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSlide === 2 && (
        <div className="flex flex-col gap-6">
          <h3 className="text-xl font-heading font-bold text-primary">
            Key Specifications &amp; Evaluation Benchmark
          </h3>
          <div className="flex flex-col divide-y divide-border">
            {[
              {
                label: "Base Model & LoRA",
                value: "Qwen2.5-7B-Instruct (4-bit, r=16, alpha=32)",
              },
              {
                label: "Training Run (L4)",
                value: "58.53 min · best_eval_loss 0.1317 (ckpt-80)",
              },
              {
                label: "Held-Out Pass (137)",
                value: "60.58% -> 97.81% (+37.23% vs Base)",
              },
              {
                label: "Tool Validity & Grounding",
                value: "100% Valid · 100% Grounded · 0% Glitch",
              },
              {
                label: "OOD Benchmark (26)",
                value: "89.47% Tool Valid · 70.37% Params · 96.15% Grounded",
              },
              {
                label: "Multi-LoRA Serving",
                value: "workloop, kosera, portfolio (1 Base VRAM)",
              },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center py-3.5">
                <span className="font-mono text-muted-foreground text-sm">{label}</span>
                <span className="font-mono text-sm font-semibold text-primary text-right max-w-[55%]">
                  {value}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Phase 5 evaluation runs on Hugging Face{" "}
            <code className="font-mono">transformers</code> +{" "}
            <code className="font-mono">peft</code> (and vLLM in serving) to
            eliminate Unsloth&apos;s inference token-duplication bug. The honest
            gap between held-out accuracy and unseen noisy OOD prompts directly
            motivates the production{" "}
            <code className="font-mono">ai_feedback -&gt; sft_v2</code>{" "}
            retraining flywheel.
          </p>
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
                href="https://github.com/rizalkr/workloop-ai-service"
                target="_blank"
                rel="noreferrer"
              >
                View AI Service on GitHub
              </a>
            </Button>
            <Button
              variant="outline"
              className="w-full font-mono font-bold tracking-wide border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              asChild
            >
              <a
                href="https://www.workloop.my.id"
                target="_blank"
                rel="noreferrer"
              >
                Launch Workloop Live App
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
                View Workloop Web Source
              </a>
            </Button>
            <Button
              variant="outline"
              className="w-full font-mono font-bold tracking-wide border-border text-foreground hover:border-primary hover:text-primary transition-colors"
              asChild
            >
              <Link href="/blog/workloop-part-2-multilora-ai">
                Read AI Engineering Deep Dive (Part 2)
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
