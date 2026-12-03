import { useRef, useState } from 'react';
import { ChevronDown, ExternalLink, Play, X } from 'lucide-react';

const experiments = [
  {
    slug: 'active-ragdoll',
    title: 'Active Ragdoll Playground',
    focus: 'Character physics',
    description: 'Drive a jointed robot through a test arena and compare active balance with passive ragdoll physics.',
    technique: 'Twelve PhysX joints constrain the rig. A feedback controller applies corrective torque, and the live mass overlay projects the center of mass onto the ground.',
    controls: 'WASD to move, Space to jump, right-drag to orbit, and scroll to zoom.',
  },
  {
    slug: 'perception-engine',
    title: 'Perception Engine',
    focus: 'Real-time rendering',
    description: 'Walk through a calibration corridor and bend its architecture, lighting palette, and ambient tone.',
    technique: 'A custom URP shader deforms the tessellated corridor in the vertex stage. The distortion parameter also drives color, camera field of view, and the pitch of a synthesized audio loop.',
    controls: 'WASD to move, drag to look, and use the distortion slider. Audio is opt-in.',
  },
  {
    slug: 'ai-behavior',
    title: 'AI Behavior Sandbox',
    focus: 'Navigation & decision-making',
    description: 'Move a signal beacon and watch an inspection robot detect it, replan, search, and resume patrol.',
    technique: 'A four-state controller uses grid line of sight and A* routing. Closing the gate changes walkability, and the overlay shows the selected route and sensor footprint.',
    controls: 'Click the floor to place the beacon. Use the panel to close the gate or show telemetry.',
  },
  {
    slug: 'gravity-lab',
    title: 'Gravity Lab',
    focus: 'Numerical simulation',
    description: 'Change the primary mass and explore three inclined orbits from any angle.',
    technique: 'A fixed-step leapfrog integrator advances the bodies at 120 Hz. A bounded history buffer stores the points used to draw each trajectory.',
    controls: 'Drag to orbit, scroll to zoom, and adjust the mass or simulation speed.',
  },
  {
    slug: 'procedural-worlds',
    title: 'Procedural Worlds',
    focus: 'Procedural level generation',
    description: 'Generate a cutaway facility and reveal the routes connecting its rooms.',
    technique: 'Seeded room placement and a spanning tree guarantee a connected layout. Optional links add loops, and the same seed and settings reproduce the geometry.',
    controls: 'Edit the seed, width, or extra links. Drag to orbit and scroll to zoom.',
  },
  {
    slug: 'interaction-framework',
    title: 'Interaction Framework',
    focus: 'Gameplay interactions',
    description: 'Restore power and move a ballast crate to unlock the exit of a maintenance chamber.',
    technique: 'Inventory and pressure-plate state feed a two-condition gate. Floor traces reflect the current interlock state, and extraction waits for the door animation to clear.',
    controls: 'Click the fuse and console, drag the crate onto the plate, then click the exit.',
  },
];

const runtimeRoot = `${import.meta.env.BASE_URL}runtime/`;
const playerUrl = slug => `${runtimeRoot}${slug}/index.html`;

export default function RuntimeLab() {
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);

  function launch(experiment, event) {
    trigger.current = event.currentTarget;
    setActive(experiment);
    dialog.current.showModal();
  }

  function close() {
    setActive(null);
    trigger.current?.focus();
  }

  return (
    <section id="runtime" className="section runtime" aria-labelledby="runtime-title">
      <div className="runtime-heading">
        <div>
          <p className="eyebrow">GAMEPLAY ENGINEERING LAB</p>
          <h2 id="runtime-title">RUNTIME<span>.</span></h2>
        </div>
        <p>Six playable Unity experiments in physics, rendering, AI, and gameplay systems. Designed for desktop with a mouse and keyboard.</p>
      </div>

      <div className="experiments runtime-experiments">
        {experiments.map(experiment => (
          <article key={experiment.slug} className="experiment">
            <img className="runtime-preview" src={`${runtimeRoot}${experiment.slug}/preview.png`} alt="" width="1176" height="674" loading="lazy" />
            <div className="experiment-body">
              <p className="eyebrow">{experiment.focus}</p>
              <h3>{experiment.title}</h3>
              <p>{experiment.description}</p>
              <details className="experiment-details">
                <summary>Technical breakdown <ChevronDown size={16} aria-hidden="true" /></summary>
                <p>{experiment.technique}</p>
                <p>{experiment.controls}</p>
              </details>
              <button className="button primary runtime-launch" type="button" aria-label={`Play ${experiment.title}`} onClick={event => launch(experiment, event)}>
                <Play size={16} aria-hidden="true" /> Play demo
              </button>
            </div>
          </article>
        ))}
      </div>

      <dialog ref={dialog} onClose={close} className="runtime-player" aria-labelledby="runtime-player-title">
        <header className="runtime-player-bar">
          <h3 id="runtime-player-title">{active?.title}</h3>
          <div>
            {active && <a href={playerUrl(active.slug)} target="_blank" rel="noopener noreferrer">Open in new tab <ExternalLink size={15} aria-hidden="true" /></a>}
            <button type="button" aria-label="Close demo" autoFocus onClick={() => dialog.current.close()}><X size={22} /></button>
          </div>
        </header>
        {active && <iframe src={playerUrl(active.slug)} title={active.title} allow="fullscreen; autoplay" allowFullScreen />}
      </dialog>
    </section>
  );
}
