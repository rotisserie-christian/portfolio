import { lazy, Suspense, useState } from "react";
import { ExpandableRow, ProjectLink, paragraphClass } from "@/components/ui/ExpandableRow";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

const ShaderDemo = lazy(() => import("./ShaderDemo"));

const demoButtonClass = "btn btn-outline border-cyan-200/25 border-2 text-cyan-100";

export default function Projects({ onLoadStarfield, starfieldRowOpen = false }) {
    const [musicDemoOpen, setMusicDemoOpen] = useState(false);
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
                            <p className={paragraphClass}>
                                My biggest project is a website for creating reactive visuals from music.
                            </p>
                            <div className="mt-4 flex flex-row flex-wrap items-center gap-3">
                                {!musicDemoOpen && (
                                    <button
                                        type="button"
                                        className={demoButtonClass}
                                        onClick={() => setMusicDemoOpen(true)}
                                    >
                                        Load demo
                                    </button>
                                )}
                                <ProjectLink href="https://crayonbrain.com/" label="Visit site" className="mt-0" />
                            </div>
                            {musicDemoOpen && (
                                <Suspense
                                    fallback={(
                                        <div className="mt-4 flex h-[500px] w-full items-center justify-center rounded-xl bg-black">
                                            <LoadingSpinner label="Loading demo" className="text-cyan-100" />
                                        </div>
                                    )}
                                >
                                    <ShaderDemo onClose={() => setMusicDemoOpen(false)} />
                                </Suspense>
                            )}
                            <p className={paragraphClass}>
                                Reactivity comes from splitting the audio into a series of bands, and then wiring each of those to 
                                different features on a canvas. For the logo pulse, bars are drawn around a mirrored semicircle, 
                                with bass wired to the top position and treble around the edges. 
                            </p>
                            <p className={paragraphClass}>
                                For the backdrop, waves emanate from the center in the shape of the audio&apos;s waveform. Sine waves 
                                draw a circle, triangle waves a diamond, and square waves a square. 
                            </p>
                        </ExpandableRow>

                        <div data-section="starfield" className="scroll-mt-28">
                            <ExpandableRow title="Starfield Background" defaultOpen={starfieldRowOpen}>
                                <p className={paragraphClass}>
                                    I made this by modifying an existing starfield background to add an orbiting effect.
                                </p>
                                <p className={paragraphClass}>
                                    It got me interested in shaders because it caused me to stumble into some of the general concepts. 
                                </p>
                                <div className="mt-4 flex flex-row flex-wrap items-center gap-3">
                                    <button
                                        type="button"
                                        className={demoButtonClass}
                                        onClick={onLoadStarfield}
                                    >
                                        Load demo
                                    </button>
                                    <ProjectLink
                                        href="https://github.com/rotisserie-christian/portfolio/tree/master/src/components/starfield"
                                        label="GitHub"
                                        icon="github"
                                        className="mt-0"
                                    />
                                </div>
                                <p className={paragraphClass}>
                                    Stars are drawn on the canvas at random coordinates, excluding a given radius around the center.
                                    Each frame, the x and y offsets are used to compute the hypotenuse of a right triangle, 
                                    which determines the distance from the center.
                                </p>
                                <p className={paragraphClass}>
                                    The angle from the center gets rotated over time, with a strength multiplier that produces a faster rotation 
                                    for stars closer to the center.
                                </p>
                            </ExpandableRow>
                        </div>

                        <ExpandableRow title="Prerendering for SPAs">
                            <p className={paragraphClass}>
                                Older React SPAs often return an empty HTML shell and rely on JavaScript to render the page.
                                That can leave crawlers without the headings, copy, or links they need.
                            </p>
                            <p className={paragraphClass}>
                                Migrating the whole application to an SSR framework can be hard to justify when only a few
                                routes need to be crawlable, so I built a small post-build prerendering script instead.
                            </p>
                            <ProjectLink href="https://github.com/rotisserie-christian/simple-prerender" label="GitHub" icon="github" />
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
