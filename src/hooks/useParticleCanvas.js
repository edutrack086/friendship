import { useEffect, useRef } from "react";

const MAX_PARTICLES = 55;
const TRAIL_THROTTLE = 160;

function mkParticle(w, h, cfg, isClick = false, ox, oy) {
  return {
    x: ox ?? Math.random() * w,
    y: oy ?? Math.random() * h,
    vx: (Math.random() - 0.5) * 0.3,
    vy: -(Math.random() * 0.45 + 0.15),
    size: Math.random() * 20 + 10,
    emoji: cfg.emojis[Math.floor(Math.random() * cfg.emojis.length)],
    opacity: Math.random() * 0.18 + 0.04,
    rot: Math.random() * 360,
    rotSpd: (Math.random() - 0.5) * 0.4,
    wobble: Math.random() * Math.PI * 2,
    wobSpd: Math.random() * 0.02 + 0.005,
    isClick,
  };
}

export function useParticleCanvas(canvasConfigs, currentRef) {
  const canvasRefs = useRef([]);
  const cvDataRef = useRef([]);
  const rafIdsRef = useRef([]);

  // Init all canvases once
  useEffect(() => {
    canvasConfigs.forEach((cfg, idx) => {
      const el = canvasRefs.current[idx];
      if (!el) return;

      const ctx = el.getContext("2d");
      const ps = [];

      const resize = () => {
        el.width = el.offsetWidth || window.innerWidth;
        el.height = el.offsetHeight || window.innerHeight;
      };
      resize();
      window.addEventListener("resize", resize);

      for (let i = 0; i < cfg.count; i++)
        ps.push(mkParticle(el.width, el.height, cfg));
      cvDataRef.current[idx] = { ps, cfg, el, ctx, active: idx === 0 };

      const draw = () => {
        if (!cvDataRef.current[idx]?.active) {
          rafIdsRef.current[idx] = requestAnimationFrame(draw);
          return;
        }
        ctx.clearRect(0, 0, el.width, el.height);
        for (let i = ps.length - 1; i >= 0; i--) {
          const p = ps[i];
          p.wobble += p.wobSpd;
          p.x += p.vx + Math.sin(p.wobble) * 0.25;
          p.y += p.vy;
          p.rot += p.rotSpd;
          if (p.isClick) {
            p.opacity -= 0.013;
            p.vy -= 0.025;
            p.size *= 0.988;
          }
          if (p.y < -50 || p.opacity <= 0) {
            if (p.isClick) {
              ps.splice(i, 1);
              continue;
            }
            p.y = el.height + 20;
            p.x = Math.random() * el.width;
            p.opacity = Math.random() * 0.18 + 0.04;
          }
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.font = p.size + "px serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(p.emoji, 0, 0);
          ctx.restore();
        }
        rafIdsRef.current[idx] = requestAnimationFrame(draw);
      };
      draw();
    });
    return () => rafIdsRef.current.forEach((id) => cancelAnimationFrame(id));
  }, []); // eslint-disable-line

  // Sync active canvas when current slide changes
  const syncActive = (current) => {
    cvDataRef.current.forEach((cv, idx) => {
      if (cv) cv.active = idx === current;
    });
  };

  // Click burst
  const spawnBurst = (clientX, clientY, slideIdx) => {
    const c = cvDataRef.current[slideIdx];
    if (!c || c.ps.length >= MAX_PARTICLES) return;
    const rect = c.el.getBoundingClientRect();
    const cx = clientX - rect.left;
    const cy = clientY - rect.top;
    const n = Math.min(6, MAX_PARTICLES - c.ps.length);
    for (let i = 0; i < n; i++) {
      const ang = ((Math.PI * 2) / n) * i + Math.random() * 0.4;
      const spd = Math.random() * 2 + 0.8;
      c.ps.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2,
        size: Math.random() * 24 + 14,
        emoji: c.cfg.emojis[Math.floor(Math.random() * c.cfg.emojis.length)],
        opacity: 1,
        rot: Math.random() * 360,
        rotSpd: (Math.random() - 0.5) * 4,
        wobble: 0,
        wobSpd: 0.04,
        isClick: true,
      });
    }
  };

  // Mouse trail
  useEffect(() => {
    let lastT = 0;
    const onMove = (e) => {
      const now = Date.now();
      if (now - lastT < TRAIL_THROTTLE) return;
      lastT = now;
      const c = cvDataRef.current[currentRef.current];
      if (!c || c.ps.length >= MAX_PARTICLES) return;
      const rect = c.el.getBoundingClientRect();
      c.ps.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -(Math.random() * 0.7 + 0.3),
        size: Math.random() * 13 + 7,
        emoji: c.cfg.emojis[Math.floor(Math.random() * c.cfg.emojis.length)],
        opacity: 0.5,
        rot: Math.random() * 360,
        rotSpd: (Math.random() - 0.5) * 2,
        wobble: 0,
        wobSpd: 0.05,
        isClick: true,
      });
    };
    document.addEventListener("mousemove", onMove);
    return () => document.removeEventListener("mousemove", onMove);
  }, [currentRef]);

  return { canvasRefs, cvDataRef, syncActive, spawnBurst };
}
