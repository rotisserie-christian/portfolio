import { ExpandableRow, ProjectLink, paragraphClass } from "@/components/ui/ExpandableRow";
import MusicComposerDemo from "./MusicComposerDemo";
import ShaderDemo from "./ShaderDemo";

const demoButtonClass = "btn btn-outline border-cyan-200/25 border-2 text-cyan-100";

export default function Projects({ onLoadStarfield, starfieldRowOpen = false }) {
    return (
        <section className="flex items-center justify-center w-full">
            <div className="flex flex-col mb-10 lg:mb-16 items-stretch w-full max-w-5xl px-4">
                <h2 className="scroll-mt-28 text-2xl lg:text-3xl ubuntu-bold text-neutral-content/85 text-left">
                    Projects
                </h2>

                <div className="relative mt-8">
                    <div
                        className="absolute left-0 top-[-20px] bottom-2 w-px bg-neutral-content/10"
                        aria-hidden="true"
                    />
                    <div className="flex flex-col items-stretch gap-4 pl-6">
                        <ExpandableRow title="Music Visuals">
                            <ShaderDemo />
                        </ExpandableRow>

                        <div data-section="starfield" className="scroll-mt-28">
                            <ExpandableRow title="Starfield Background" defaultOpen={starfieldRowOpen}>
                                <p className={paragraphClass}>
                                    I made this by modifying an existing starfield background to add an orbiting effect.
                                </p>
                                <p className={paragraphClass}>
                                    It got me interested in shaders because it caused me to stumble into some of the general concepts. 
                                </p>
                                <div className="mt-4">
                                    <button
                                        type="button"
                                        className={demoButtonClass}
                                        onClick={onLoadStarfield}
                                    >
                                        Load demo
                                    </button>
                                </div>
                                <p className={paragraphClass}>
                                    Stars are drawn on the canvas at random coordinates, excluding a given radius around the center.
                                </p>
                                <p className={paragraphClass}>
                                    Each frame, the x and y offsets are used to compute the hypotenuse of a right triangle, 
                                    which determines the distance from the center.
                                </p>
                                <p className={paragraphClass}>
                                    The angle from the center gets rotated over time, with a strength multiplier that produces a faster rotation 
                                    for stars closer to the center.
                                </p>
                            </ExpandableRow>
                        </div>

                        <ExpandableRow title="Music Composer">
                            <p className={paragraphClass}>
                                My biggest project is a website for creating reactive visuals from music.
                            </p>
                            <p className={paragraphClass}>
                                Providing music ready to use is a great way to engage users, but the bandwidth adds up fast.
                            </p>
                            <p className={paragraphClass}>
                                To get the most variety for the least data, I built a composer on-site.
                                That way we only need to transfer the sequence, and the client reconstructs the song using samples and synthesized sounds.
                            </p>
                            <MusicComposerDemo />
                            <p className={paragraphClass}>
                                Music is written using two separate step sequencer components, one for drums and the other for instruments.
                            </p>
                            <p className={paragraphClass}>
                                Each composer reads and modifies data in a ToneJS sequence. Sequence data is stored in refs. Using state would rerender the
                                component and recreate the sequence instance on every step, which causes stale closures and noticeable latency at higher BPMs.
                                During playback, the callback reads the current sequence from the ref and decides whether to trigger a sound.
                            </p>
                            <p className={paragraphClass}>
                                The currently playing step in both sequencers is highlighted during playback. Doing that with state would rerender on every step.
                                Instead, the current step is stored as a ref and updated by Tone. The same callback that triggers audio also updates the DOM,
                                moving the highlighting from the previous step to the current one. That keeps the UI in sync with audio and only rerenders when
                                the sequence changes or playback stops.
                            </p>
                        </ExpandableRow>

                        <ExpandableRow title="Prerendering for SPAs">
                            <p className={paragraphClass}>
                                Older React SPAs often return an empty HTML shell and rely on JavaScript to render the page.
                                That can leave crawlers without the headings, copy, or links they need.
                            </p>
                            <p className={paragraphClass}>
                                Migrating the whole application to an SSR framework can be hard to justify when only a few
                                routes need to be crawlable, so I built a small post-build prerendering script instead.
                            </p>
                            <ProjectLink href="https://github.com/rotisserie-christian/simple-prerender" label="GitHub" />
                            <p className={paragraphClass}>
                                After Vite builds the site, the script opens each configured route in headless Chromium,
                                waits for the page to render, and saves the resulting HTML to the matching path in
                                {" "}<code className="text-neutral-content/85">dist/</code>.
                                It is meant for a short list of important pages, not as a replacement for SSR or static site
                                generation.
                            </p>
                        </ExpandableRow>
                    </div>
                </div>
            </div>
        </section>
    );
}
