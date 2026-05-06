"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw, Pause } from "lucide-react";

/**
 * Brick Breaker on HTML5 Canvas.
 * - Theme-aware colors via CSS custom properties.
 * - Keyboard (← →), touch drag, and mouse control.
 */

type State = "idle" | "playing" | "paused" | "over" | "won";

const ROWS = 5;
const COLS = 9;
const BRICK_H = 22;
const BRICK_GAP = 6;
const PADDLE_W = 96;
const PADDLE_H = 12;
const BALL_R = 7;
const SPEED_BASE = 4.2;

function getThemeColors() {
  if (typeof window === "undefined") return { bg: "0,0,0", fg: "255,255,255", acc: "0,255,0", acc2: "255,0,255", bd: "80,80,80" };
  const s = getComputedStyle(document.documentElement);
  return {
    bg: s.getPropertyValue("--bg").trim() || "10,12,14",
    fg: s.getPropertyValue("--fg").trim() || "240,240,240",
    acc: s.getPropertyValue("--accent").trim() || "57,255,136",
    acc2: s.getPropertyValue("--accent2").trim() || "255,64,196",
    bd: s.getPropertyValue("--border").trim() || "60,60,60",
  };
}

export default function Arcade() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const stateRef = useRef<State>("idle");
  const [state, setState] = useState<State>("idle");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [best, setBest] = useState(0);

  // game objects (in refs, not React state — 60fps)
  const game = useRef({
    w: 0, h: 0,
    paddleX: 0,
    ballX: 0, ballY: 0,
    vx: 0, vy: 0,
    bricks: [] as { x: number; y: number; w: number; h: number; alive: boolean; hue: number }[],
    keys: { left: false, right: false },
    pointerX: null as number | null,
  });

  useEffect(() => {
    const saved = Number(localStorage.getItem("arcade-best") || 0);
    setBest(saved);
  }, []);

  const setStateBoth = (s: State) => { stateRef.current = s; setState(s); };

  const resetLevel = () => {
    const g = game.current;
    const totalGap = BRICK_GAP * (COLS + 1);
    const brickW = (g.w - totalGap) / COLS;
    const bricks: typeof g.bricks = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        bricks.push({
          x: BRICK_GAP + c * (brickW + BRICK_GAP),
          y: 40 + r * (BRICK_H + BRICK_GAP),
          w: brickW,
          h: BRICK_H,
          alive: true,
          hue: r / ROWS,
        });
      }
    }
    g.bricks = bricks;
  };

  const resetBall = (launch = false) => {
    const g = game.current;
    g.paddleX = g.w / 2 - PADDLE_W / 2;
    g.ballX = g.w / 2;
    g.ballY = g.h - 40;
    const angle = (Math.random() * 0.6 - 0.3) + -Math.PI / 2; // mostly up
    const sp = SPEED_BASE;
    g.vx = Math.cos(angle) * sp;
    g.vy = Math.sin(angle) * sp;
    if (!launch) { g.vx = 0; g.vy = 0; }
  };

  const startGame = () => {
    setScore(0); setLives(3);
    resetLevel();
    resetBall(true);
    setStateBoth("playing");
  };

  const togglePause = () => {
    if (stateRef.current === "playing") setStateBoth("paused");
    else if (stateRef.current === "paused") setStateBoth("playing");
  };

  // resize + init
  useEffect(() => {
    const cv = canvasRef.current!;
    const wrap = wrapRef.current!;
    const ctx = cv.getContext("2d")!;
    let colors = getThemeColors();

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const w = Math.floor(rect.width);
      const h = Math.floor(Math.min(480, Math.max(360, rect.width * 0.55)));
      const dpr = window.devicePixelRatio || 1;
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = w + "px";
      cv.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      game.current.w = w;
      game.current.h = h;
      resetLevel();
      if (stateRef.current === "idle") resetBall(false);
    };
    resize();
    window.addEventListener("resize", resize);

    // Theme change observer
    const mo = new MutationObserver(() => { colors = getThemeColors(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    // keyboard
    const down = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") game.current.keys.left = true;
      if (e.key === "ArrowRight") game.current.keys.right = true;
      if (e.key === " ") { e.preventDefault(); if (stateRef.current === "idle" || stateRef.current === "over" || stateRef.current === "won") startGame(); else togglePause(); }
    };
    const up = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") game.current.keys.left = false;
      if (e.key === "ArrowRight") game.current.keys.right = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    // pointer
    const onMove = (clientX: number) => {
      const rect = cv.getBoundingClientRect();
      game.current.pointerX = clientX - rect.left;
    };
    const mm = (e: MouseEvent) => onMove(e.clientX);
    const tm = (e: TouchEvent) => { if (e.touches[0]) onMove(e.touches[0].clientX); };
    cv.addEventListener("mousemove", mm);
    cv.addEventListener("touchmove", tm, { passive: true });
    cv.addEventListener("touchstart", tm, { passive: true });

    const loop = () => {
      const g = game.current;
      const st = stateRef.current;
      const { bg, fg, acc, acc2, bd } = colors;

      // BG
      ctx.fillStyle = `rgb(${bg})`;
      ctx.fillRect(0, 0, g.w, g.h);

      // grid backdrop
      ctx.strokeStyle = `rgb(${bd} / 0.25)`;
      ctx.lineWidth = 1;
      for (let x = 0; x < g.w; x += 24) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, g.h); ctx.stroke();
      }

      if (st === "playing") {
        // paddle movement
        if (g.pointerX != null) {
          g.paddleX += (g.pointerX - PADDLE_W / 2 - g.paddleX) * 0.3;
        } else {
          const speed = 7;
          if (g.keys.left) g.paddleX -= speed;
          if (g.keys.right) g.paddleX += speed;
        }
        g.paddleX = Math.max(0, Math.min(g.w - PADDLE_W, g.paddleX));

        // ball
        g.ballX += g.vx;
        g.ballY += g.vy;

        if (g.ballX - BALL_R < 0) { g.ballX = BALL_R; g.vx *= -1; }
        if (g.ballX + BALL_R > g.w) { g.ballX = g.w - BALL_R; g.vx *= -1; }
        if (g.ballY - BALL_R < 0) { g.ballY = BALL_R; g.vy *= -1; }

        // paddle collision
        const py = g.h - 24;
        if (
          g.ballY + BALL_R >= py &&
          g.ballY + BALL_R <= py + PADDLE_H + 4 &&
          g.ballX >= g.paddleX &&
          g.ballX <= g.paddleX + PADDLE_W &&
          g.vy > 0
        ) {
          const hit = (g.ballX - (g.paddleX + PADDLE_W / 2)) / (PADDLE_W / 2);
          const angle = hit * (Math.PI / 3); // -60..60
          const sp = Math.min(7.5, Math.hypot(g.vx, g.vy) * 1.02);
          g.vx = Math.sin(angle) * sp;
          g.vy = -Math.abs(Math.cos(angle) * sp);
        }

        // bricks
        for (const b of g.bricks) {
          if (!b.alive) continue;
          if (
            g.ballX + BALL_R > b.x &&
            g.ballX - BALL_R < b.x + b.w &&
            g.ballY + BALL_R > b.y &&
            g.ballY - BALL_R < b.y + b.h
          ) {
            b.alive = false;
            setScore((s) => s + 10);
            // pick which side
            const dx1 = Math.abs(g.ballX - b.x);
            const dx2 = Math.abs(g.ballX - (b.x + b.w));
            const dy1 = Math.abs(g.ballY - b.y);
            const dy2 = Math.abs(g.ballY - (b.y + b.h));
            const m = Math.min(dx1, dx2, dy1, dy2);
            if (m === dy1 || m === dy2) g.vy *= -1; else g.vx *= -1;
            break;
          }
        }

        // win?
        if (g.bricks.every((b) => !b.alive)) {
          setStateBoth("won");
          setBest((b) => { const nb = Math.max(b, 0); localStorage.setItem("arcade-best", String(Math.max(b, scoreRef.current))); return nb; });
        }

        // bottom
        if (g.ballY - BALL_R > g.h) {
          setLives((l) => {
            const nl = l - 1;
            if (nl <= 0) {
              setStateBoth("over");
              const finalScore = scoreRef.current;
              setBest((b) => {
                const nb = Math.max(b, finalScore);
                localStorage.setItem("arcade-best", String(nb));
                return nb;
              });
            } else {
              resetBall(true);
            }
            return Math.max(0, nl);
          });
        }
      }

      // draw bricks
      for (const b of g.bricks) {
        if (!b.alive) continue;
        const col = b.hue < 0.5 ? acc : acc2;
        ctx.fillStyle = `rgb(${col} / ${0.75 + b.hue * 0.25})`;
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.strokeStyle = `rgb(${bg})`;
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x, b.y, b.w, b.h);
      }

      // paddle
      ctx.fillStyle = `rgb(${fg})`;
      ctx.fillRect(g.paddleX, g.h - 24, PADDLE_W, PADDLE_H);

      // ball
      ctx.beginPath();
      ctx.arc(g.ballX, g.ballY, BALL_R, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${acc})`;
      ctx.shadowColor = `rgb(${acc})`;
      ctx.shadowBlur = 16;
      ctx.fill();
      ctx.shadowBlur = 0;

      // overlays
      if (st !== "playing") {
        ctx.fillStyle = `rgb(${bg} / 0.75)`;
        ctx.fillRect(0, 0, g.w, g.h);
        ctx.fillStyle = `rgb(${fg})`;
        ctx.textAlign = "center";
        ctx.font = "600 28px JetBrains Mono, monospace";
        const msg =
          st === "idle" ? "BRICK BREAKER"
          : st === "paused" ? "PAUSED"
          : st === "over" ? "GAME OVER"
          : "CLEARED!";
        ctx.fillText(msg, g.w / 2, g.h / 2 - 6);
        ctx.font = "400 13px JetBrains Mono, monospace";
        ctx.fillStyle = `rgb(${acc})`;
        const hint = st === "idle"
          ? "Press START or SPACE · ← → / mouse to move"
          : st === "paused" ? "Press SPACE to resume"
          : `Score ${scoreRef.current} · Press SPACE to play again`;
        ctx.fillText(hint, g.w / 2, g.h / 2 + 22);
      }

      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      cv.removeEventListener("mousemove", mm);
      cv.removeEventListener("touchmove", tm as any);
      cv.removeEventListener("touchstart", tm as any);
      mo.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keep latest score in a ref for overlay
  const scoreRef = useRef(0);
  useEffect(() => { scoreRef.current = score; }, [score]);

  return (
    <section id="arcade" data-testid="arcade-section" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p className="section-label mb-3">
              <span className="bracket">05 / ARCADE</span>
            </p>
            <h2 className="font-display text-5xl font-black leading-none md:text-7xl">
              Break some <span className="italic text-accent">bricks.</span>
            </h2>
            <p className="mt-4 max-w-xl text-fg/70">
              A fully playable Brick Breaker built from scratch on HTML5 Canvas. Keyboard (← →),
              mouse, and touch all work. Theme-aware colors — try switching themes mid-game.
            </p>
          </div>

          <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-widest">
            <div>
              <div className="text-muted">Score</div>
              <div data-testid="arcade-score" className="font-display text-3xl font-bold text-accent">
                {score}
              </div>
            </div>
            <div>
              <div className="text-muted">Lives</div>
              <div data-testid="arcade-lives" className="font-display text-3xl font-bold">
                {"♥".repeat(lives) || "—"}
              </div>
            </div>
            <div>
              <div className="text-muted">Best</div>
              <div data-testid="arcade-best" className="font-display text-3xl font-bold">
                {best}
              </div>
            </div>
          </div>
        </motion.div>

        <div ref={wrapRef} className="relative overflow-hidden rounded-3xl glass-card p-3">
          <canvas
            ref={canvasRef}
            data-testid="arcade-canvas"
            className="block w-full rounded-2xl"
            style={{ touchAction: "none" }}
          />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {(state === "idle" || state === "over" || state === "won") && (
            <button onClick={startGame} className="btn" data-testid="arcade-start-btn">
              <Play size={14} /> Start
            </button>
          )}
          {(state === "playing" || state === "paused") && (
            <button onClick={togglePause} className="btn" data-testid="arcade-pause-btn">
              <Pause size={14} /> {state === "paused" ? "Resume" : "Pause"}
            </button>
          )}
          <button onClick={startGame} className="btn btn-ghost" data-testid="arcade-reset-btn">
            <RotateCcw size={14} /> Reset
          </button>
          <span className="ml-auto self-center font-mono text-xs text-muted">
            SPACE = start / pause · ← → or mouse = move paddle
          </span>
        </div>
      </div>
    </section>
  );
}
