import LogList from '../../components/LogList';
import SideBox from '../../components/SideBox';
import { useProjectChangelog } from '../../lib/changelog';
import type { ProjectMeta } from '../../types';

export const metadata: ProjectMeta = {
  slug: 'chromoly',
  name: 'Chromoly',
  category: 'Minecraft & Games',
  accent: 'amber',
  status: 'ACTIVE',
  version: 'v1.1.0',
  updated: '2026-12-26',
  summary:
    'A universal single-JAR plugin for Paper 1.21+ and Velocity 3.x backed by a zero-copy off-heap Rust compute bridge using Kotlin 2.1, Java FFM, and Rayon.',
  image: '/images/chromoly.svg',
  imageAlt: 'Chromoly Paper, Velocity, Java FFM, and Rust compute bridge diagram',
  repository: 'https://github.com/Shadowstar2/Chromoly'
};

const architecturePoints = [
  ['Platform isolation', 'dev.chromoly.core.* houses the pure Kotlin/JDK/FFM engine (ChromolyEngine) with zero Bukkit, Paper, Velocity, Adventure, or SnakeYAML imports.'],
  ['Dual entrypoints', 'Ships both paper-plugin.yml (Paper 1.21+, WorldUnloadEvent epoch hook) and velocity-plugin.json (Velocity 3.x, 50 ms drain task) inside one Shadow JAR.'],
  ['Single-JAR natives', 'Gradle compiles rust-core and embeds platform cdylibs under natives/<os>-<arch>/. At runtime, Chromoly extracts, SHA-256 verifies, and loads the binary via FFM SymbolLookup.libraryLookup.'],
  ['Memory & FFM', 'One process-wide Arena.ofShared() allocation backs both SPSC ring buffers and a pre-allocated off-heap payload slab, using bulk MemorySegment.copy alongside ValueLayout, VarHandle, and Linker.'],
  ['SPSC & cache lines', 'One channel pair (cmdRing: JVM → Rust, cplRing: Rust → JVM) with 64-byte cache-line padding separating head (offset 64) and tail (offset 128) indices to eliminate false sharing.'],
  ['Backpressure & caps', 'Non-blocking submits emit throttled warnings at >80% ring utilization; resident Rust state auto-scales under a hard max-resident-memory-mb cap surfaced in /chromoly status.'],
  ['Epoch & teardown', '32-byte #[repr(C)] "CMLY" header carries atomic epoch_gen to drop stale completions; Arena.ofShared() closes only after chromoly_join completes cleanly.']
];

const nativeTargets = [
  ['Windows x86_64', 'natives/windows-x86_64/chromoly_core.dll', 'Yes'],
  ['Linux x86_64', 'natives/linux-x86_64/libchromoly_core.so', 'Yes (ubuntu-22.04)'],
  ['Linux aarch64', 'natives/linux-aarch64/libchromoly_core.so', 'Host build / -PnativesDir'],
  ['macOS aarch64', 'natives/macos-aarch64/libchromoly_core.dylib', 'Host build / -PnativesDir'],
  ['macOS x86_64', 'natives/macos-x86_64/libchromoly_core.dylib', 'Host build / -PnativesDir']
];

const commands = [
  ['/chromoly', 'chromoly.*', 'Help card of permitted subcommands (alias /cml)'],
  ['/chromoly status', 'chromoly.status', 'Health, epoch_gen, ring utilization, drops & resident Rust memory'],
  ['/chromoly bench rays [raysPerTick] [ticks]', 'chromoly.bench', 'Static 512-AABB raycast benchmark (Paper & Velocity)'],
  ['/chromoly bench entities [entities] [raysPerTick] [ticks]', 'chromoly.bench', 'Moving-entity hitbox snapshot benchmark (Paper)'],
  ['/chromoly reload', 'chromoly.reload', 'Hot-reloads benchmark/diagnostics and bumps epoch_gen']
];

export default function Chromoly() {
  const { entries: changelog } = useProjectChangelog(metadata.slug);

  return (
    <div className="grid gap-9 pt-7 lg:grid-cols-[minmax(0,1fr)_245px]">
      <div className="text-slate-300">
        <section className="mb-9">
          <h2 className="mb-3 text-lg font-semibold">Architecture overview</h2>
          <p className="mb-4 text-sm leading-7 text-slate-400">
            Chromoly offloads heavy compute off the main thread with zero garbage-collection overhead.
            Built with pure Kotlin 2.1 (zero <code className="font-mono text-[11px] text-slate-300">.java</code>{' '}
            sources), Java 21 Foreign Function &amp; Memory (FFM), and a native Rust engine powered by{' '}
            <code className="font-mono text-[11px] text-slate-300">bytemuck</code> and{' '}
            <code className="font-mono text-[11px] text-slate-300">rayon</code>, it runs identically on Paper 1.21+
            and Velocity 3.x from a single drop-in JAR.
          </p>
          {architecturePoints.map(([name, detail]) => (
            <div className="grid gap-1 border-t border-line py-3 sm:grid-cols-[165px_1fr]" key={name}>
              <b className="font-mono text-[10px] text-amber-200">{name}</b>
              <span className="text-xs leading-6 text-slate-400">{detail}</span>
            </div>
          ))}
        </section>

        <section className="mb-9">
          <h2 className="mb-3 text-lg font-semibold">RaycastService &amp; runtime config</h2>
          <p className="mb-3 text-sm leading-7 text-slate-400">
            <code className="font-mono text-[11px] text-slate-300">RaycastService</code> transfers flat 48-byte{' '}
            <code className="font-mono text-[11px] text-slate-300">RayInput</code> structs and 56-byte{' '}
            <code className="font-mono text-[11px] text-slate-300">EntityAabb</code> batches into disjoint off-heap slab
            partitions via bulk <code className="font-mono text-[11px] text-slate-300">MemorySegment.copy</code>,
            executes parallel raycasting in Rust via Rayon, and writes flat 48-byte{' '}
            <code className="font-mono text-[11px] text-slate-300">RayHit</code> results back into the slab.
          </p>
          <p className="text-xs leading-6 text-slate-400">
            Startup sizing is configured via <code className="font-mono text-[11px] text-amber-200">slab-size-mb</code>{' '}
            (default 16), <code className="font-mono text-[11px] text-amber-200">ring-size-mb</code> (default 4 MiB /
            65,536 slots per direction), and{' '}
            <code className="font-mono text-[11px] text-amber-200">max-resident-memory-mb</code> (default 128 MiB cap).
          </p>
        </section>

        <section className="mb-9">
          <h2 className="mb-3 text-lg font-semibold">Commands &amp; permissions</h2>
          <div className="overflow-x-auto border border-line">
            <table className="w-full min-w-[560px] border-collapse text-left text-xs">
              <thead className="bg-panel font-mono text-[9px] uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="p-3">Command</th>
                  <th className="p-3">Permission</th>
                  <th className="p-3">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {commands.map(([cmd, perm, purpose]) => (
                  <tr className="border-t border-line" key={cmd}>
                    <td className="p-3 font-mono text-[10px] text-amber-200">{cmd}</td>
                    <td className="p-3 font-mono text-[10px] text-slate-400">{perm}</td>
                    <td className="p-3 text-slate-400">{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-9">
          <h2 className="mb-3 text-lg font-semibold">Embedded native layout</h2>
          <div className="overflow-x-auto border border-line">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead className="bg-panel font-mono text-[9px] uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="p-3">Platform</th>
                  <th className="p-3">Embedded JAR Resource Path</th>
                  <th className="p-3">Release JAR</th>
                </tr>
              </thead>
              <tbody>
                {nativeTargets.map(([platform, resourcePath, releaseStatus]) => (
                  <tr className="border-t border-line" key={platform}>
                    <td className="p-3 text-slate-300">{platform}</td>
                    <td className="p-3 font-mono text-[10px] text-amber-200">{resourcePath}</td>
                    <td className="p-3 font-mono text-[10px] text-slate-400">{releaseStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-9">
          <h2 className="mb-3 text-lg font-semibold">Changelog</h2>
          <LogList items={changelog} pageSize={12} />
        </section>
      </div>

      <aside className="grid content-start gap-3">
        <SideBox title="Repository">
          <a href={metadata.repository} target="_blank" rel="noreferrer">
            GitHub / Shadowstar2 ↗
          </a>
          <a href={metadata.repository + '/releases'} target="_blank" rel="noreferrer">
            Releases (v1.1.0) ↗
          </a>
          <a href={metadata.repository + '/blob/main/README.md'} target="_blank" rel="noreferrer">
            Architecture &amp; setup ↗
          </a>
        </SideBox>
        <SideBox title="Built with">
          <span>Kotlin 2.1 · JDK 21 FFM</span>
          <span>Paper 1.21+ · Velocity 3.x</span>
          <span>Rust · Cargo · bytemuck · rayon</span>
          <span>Gradle Shadow JAR</span>
        </SideBox>
        <SideBox title="License">
          <span>MIT</span>
        </SideBox>
      </aside>
    </div>
  );
}
