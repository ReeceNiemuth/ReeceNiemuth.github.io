import { memo, useEffect, useRef, useState } from 'react';
import portrait from './portrait-data.json';
import { COLS, PORTRAIT_X, PORTRAIT_Y, ROWS, makeOcclusion, terrainFrame } from './terrain';

const PROMPTS = ["What would you like to explore today?", "Telemetry and SIEM?", "Data Science for System Security?", "Applied AI and ML for Cyber?", "Automation and DevSecOps?"];

const mask = makeOcclusion(portrait);
const initialFrame = terrainFrame(0, mask);
const Portrait = memo(function Portrait() {
  return <pre className="ascii-layer ascii-portrait" aria-hidden="true">{
    Array.from({ length: ROWS }, (_, y) => {
      const row = portrait.cells[y - PORTRAIT_Y];
      return <span key={y} className="ascii-row">{row ? <>{' '.repeat(PORTRAIT_X)}{row.map((cell, x) => cell ? <span key={x} style={{ color: cell[1] }}>{cell[0]}</span> : ' ')}{' '.repeat(COLS - PORTRAIT_X - portrait.columns)}</> : ' '.repeat(COLS)}</span>;
    })
  }</pre>;
});

export default function AsciiTerminal() {
  const dim = useRef<HTMLPreElement>(null);
  const lit = useRef<HTMLPreElement>(null);
  const binary = useRef<HTMLPreElement>(null);
  const terminal = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const cli = useRef<HTMLSpanElement>(null);
  const typing = useRef({ index: 0, count: 0, deleting: false, delay: 200 });
  const initialPrompt = useRef(typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? PROMPTS[0] : "");
  const [paused, setPaused] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => { if (mq.matches) setPaused(true); };
    mq.addEventListener('change', change);
    return () => mq.removeEventListener('change', change);
  }, []);
  useEffect(() => {
    if (!terminal.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(terminal.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (paused || !visible) return;
    const allowed: [number,number][] = [];
    let bottom=0; portrait.cells.forEach((r,y)=>{if(r.some(Boolean)) bottom=y+PORTRAIT_Y;});
    for(let y=3;y<bottom-1;y++) for(let x=3;x<COLS-3;x++) if(!mask[y*COLS+x]) allowed.push([x,y]);
    if(!allowed.length) return;
    type Bit={x:number;y:number;digit:string;life:number;age:number};
    const bits:Bit[]=[];
    function spawn(age=0):Bit {let pos:[number,number];do{pos=allowed[Math.floor(Math.random()*allowed.length)];}while(bits.some(b=>b.x===pos[0]&&b.y===pos[1]));return {x:pos[0],y:pos[1],digit:Math.random()<.5?'0':'1',life:2.5+Math.random()*3,age};}
    for(let i=0;i<12;i++)bits.push(spawn(Math.random()*2.5));
    let id=0,last=0;
    function tick(now:number){if(!document.hidden && (!last||now-last>=90)){const dt=last?Math.min((now-last)/1000,.15):0;last=now;const grid=Array.from({length:ROWS},()=>Array<string>(COLS).fill(' '));for(let i=0;i<bits.length;i++){bits[i].age+=dt;if(bits[i].age>=bits[i].life)bits[i]=spawn();const b=bits[i];const opacity=.42*Math.sin(Math.PI*b.age/b.life)**1.2;grid[b.y][b.x]=`<span style="opacity:${opacity.toFixed(2)}">${b.digit}</span>`;}if(binary.current)binary.current.innerHTML=grid.map(r=>r.join('')).join('\n');}id=requestAnimationFrame(tick);}
    id=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(id);
  },[paused,visible]);
  useEffect(() => {
    if (paused || !visible) return;
    let id = 0, last = 0;
    const loop = (now: number) => {
      if (!document.hidden && (last === 0 || now - last >= 65)) {
        elapsed.current += last ? Math.min((now - last) / 1000, .10) : 0;
        last = now;
        const frame = terrainFrame(elapsed.current, mask);
        if (dim.current) dim.current.textContent = frame[0];
        if (lit.current) lit.current.textContent = frame[1];
      }
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [paused, visible]);
  useEffect(() => {
    if (paused || !visible) return;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (document.hidden) { timer = setTimeout(tick, 200); return; }
      const state = typing.current;
      const phrase = PROMPTS[state.index];
      if (!state.deleting) {
        state.count++;
        if (state.count >= phrase.length) { state.count = phrase.length; state.deleting = true; state.delay = 1700; }
        else state.delay = 55;
      } else {
        state.count--;
        if (state.count <= 0) { state.count = 0; state.deleting = false; state.index = (state.index + 1) % PROMPTS.length; state.delay = 280; }
        else state.delay = 28;
      }
      if (cli.current) cli.current.textContent = phrase.slice(0, state.count);
      timer = setTimeout(tick, state.delay);
    };
    timer = setTimeout(tick, typing.current.delay);
    return () => clearTimeout(timer);
  }, [paused, visible]);
  return <div className="ascii-terminal" ref={terminal} data-paused={paused || !visible}>
    <div className="terminal-chrome">
      <div className="render-status" role="status"><i className="render-square" /><span>{paused || !visible ? "STATIC" : "RENDERING"}</span></div>
      <button type="button" className="motion-toggle" aria-label={paused ? 'Play background animation' : 'Pause background animation'} aria-pressed={paused} onClick={() => setPaused(p => !p)}>{paused ? '▶ PLAY' : 'Ⅱ PAUSE'}</button>
    </div>
    <div className="ascii-stage" role="img" aria-label="Grayscale ASCII text portrait of Reece Niemuth over a projected ASCII terrain">
      <pre ref={dim} className="ascii-layer ascii-dim" aria-hidden="true">{initialFrame[0]}</pre>
      <pre ref={lit} className="ascii-layer ascii-lit" aria-hidden="true">{initialFrame[1]}</pre>
      <pre ref={binary} className="ascii-layer ascii-binary" aria-hidden="true" />
      <Portrait />
    </div>
    <div className="cli-line" aria-hidden="true"><span className="cli-prefix">&gt;</span> <span className="cli-text" ref={cli}>{initialPrompt.current}</span><i className="cli-cursor" /></div>
  </div>;
}
