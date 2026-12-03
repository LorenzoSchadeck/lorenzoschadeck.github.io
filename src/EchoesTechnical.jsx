import { useState } from 'react';
import { Activity, AudioLines, ExternalLink, Layers3, Save, ScanLine } from 'lucide-react';

const sourceRoot = 'https://github.com/LorenzoSchadeck/Echoes/blob/main/Echoes/Assets/Scripts/';
const technicalAreas = [
  { title: 'Event-driven perception', icon: Activity, summary: 'A central sanity state broadcasts changes to systems that control the player experience. Flashback and remedy events coordinate state transitions across listeners.', files: [['Sanity manager','InsanitySystem/InsanityManager.cs'], ['Shader controller','InsanitySystem/ShaderInsanityController.cs'], ['FMOD ambient audio','InsanitySystem/AmbientInsanityAudio.cs']] },
  { title: 'Runtime visual effects', icon: Layers3, summary: 'Sanity drives transitions in URP post-processing and material parameters, while registered deformable objects support texture distortion and mesh deformation. MaterialPropertyBlocks apply per-renderer settings.', files: [['Post-processing','Post-Processing/PostProcessingManager.cs'], ['Deformation manager','Deformation/DeformationManager.cs'], ['Deformable object','Deformation/DeformableObject.cs']] },
  { title: 'Dynamic horror director', icon: AudioLines, summary: 'A timed event director considers sanity, story progression, recent events and accumulated tension. The repetition buffer and tension cooldown are designed to preserve variation and pacing.', files: [['Horror event manager','Events/HorrorEventManager.cs'], ['Event definitions','Events/HorrorEventData.cs']] },
  { title: 'Checkpoint persistence', icon: Save, summary: 'A versioned JSON checkpoint records player state, collected evidence, inventory and scene object states. Object IDs and an ISaveable contract enable state capture and restoration across scene reloads.', files: [['Save system','Save/SaveSystem.cs'], ['Saveable contract','Save/ISaveable.cs'], ['Object identity','Save/SaveableId.cs']] },
];
const clamp = value => Math.min(1, Math.max(0, value));

function Meter({ label, value, note }) {
  return <div className="tech-meter"><div><span>{label}</span><strong>{Math.round(value * 100)}%</strong></div><div className="tech-track" aria-hidden="true"><div style={{width:`${value * 100}%`}}/></div><small>{note}</small></div>;
}

export default function EchoesTechnical() {
  const [sanity,setSanity] = useState(65);
  const s = sanity / 100;
  const visual = clamp((0.5-s)/0.5);
  const texture = clamp((0.6-s)/0.3);
  const mesh = clamp((0.3-s)/0.3);
  const chance = 0.8 - 0.5 * s;
  const tier = s < .4 ? 3 : s < .7 ? 2 : 1;
  return <section id="case-technical" className="section case-technical">
    <p className="eyebrow">TECHNICAL BREAKDOWN / SOURCE-VERIFIED</p>
    <h2>Engineering the tension<span>.</span></h2>
    <p className="case-lead">The project's public Unity source reveals a set of interconnected systems that adapt the horror experience as the player's internal state changes.</p>
    <div className="technical-demo">
      <div className="technical-demo-head"><span><ScanLine size={18}/> INTERACTIVE CODE MODEL</span><span>WEB VISUALIZATION</span></div>
      <div className="technical-demo-layout">
        <div className="technical-input"><p className="eyebrow">INSANITY MANAGER</p><h3>Player sanity</h3><div className="sanity-number">{sanity}<span>%</span></div><label htmlFor="sanity-slider">Adjust the normalized sanity state</label><input id="sanity-slider" type="range" min="0" max="100" value={sanity} onChange={event=>setSanity(Number(event.target.value))}/><div className="range-labels"><span>0 / depleted</span><span>100 / full</span></div><button className="button secondary" onClick={()=>setSanity(65)}>Reset value</button></div>
        <div className="technical-effects"><p className="eyebrow">SUBSCRIBING SYSTEMS</p><Meter label="Post-processing blend" value={visual} note="Default start threshold: 50% sanity"/><Meter label="Texture deformation progression" value={texture} note="Default range: 60% → 30% sanity"/><Meter label="Mesh deformation progression" value={mesh} note="Default start threshold: 30% sanity"/><div className="director-readout"><div><span>Event roll chance</span><strong>{Math.round(chance*100)}%</strong></div><div><span>Sanity-based tier cap</span><strong>{tier} / 3</strong></div></div></div>
      </div>
      <p className="technical-disclaimer">Browser-side interpretation of serialized script defaults, not a Unity build or measured gameplay. Scene configuration, story acts, temporary effects and cooldowns can change actual behavior.</p>
    </div>
    <div className="tech-area-grid">{technicalAreas.map(({title,icon:Icon,summary,files})=><article key={title} className="tech-area"><div className="system-icon"><Icon size={24} strokeWidth={1.5}/></div><h3>{title}</h3><p>{summary}</p><div className="tech-sources">{files.map(([label,path])=><a href={sourceRoot+path} key={path} target="_blank" rel="noreferrer">{label}<ExternalLink size={13}/></a>)}</div></article>)}</div>
    <div className="actions"><a href="https://github.com/LorenzoSchadeck/Echoes" className="button secondary" target="_blank" rel="noreferrer">Explore the source repository <ExternalLink size={15}/></a></div>
  </section>;
}
