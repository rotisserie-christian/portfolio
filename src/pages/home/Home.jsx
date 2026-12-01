import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Projects from "./Projects";
import StarfieldDemo from "./StarfieldDemo";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/ui/Footer";
import ErrorBoundary from "@/components/ui/ErrorBoundary";
import canadaFlag from "@/assets/ca.svg";

export default function Home() {
    const location = useLocation();
    const [starfieldOpen, setStarfieldOpen] = useState(false);
    const [starfieldRowOpen, setStarfieldRowOpen] = useState(false);

    const openStarfield = () => {
        setStarfieldRowOpen(true);
        window.scrollTo(0, 0);
        setStarfieldOpen(true);
    };

    useEffect(() => {
        if (starfieldOpen || !starfieldRowOpen) return;

        const timer = setTimeout(() => {
            document.querySelector('[data-section="starfield"]')?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }, 100);
        return () => clearTimeout(timer);
    }, [starfieldOpen, starfieldRowOpen]);

    useEffect(() => {
        const section = location.state?.scrollTo;
        if (!section) return;

        const timer = setTimeout(() => {
            document.querySelector(`[data-section="${section}"]`)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
        }, 100);
        return () => clearTimeout(timer);
    }, [location.state]);

    return (
        <>
            <Helmet>
                <title>Christian Waters | Developer</title>
                <meta name="description" content="Music visuals developer in Saskatoon, Canada, building audio-reactive shaders and a stock library of abstract visuals." />
                <link rel="canonical" href="https://christianwaters.dev/" />
            </Helmet>

            {starfieldOpen ? (
                <ErrorBoundary name="Starfield">
                    <StarfieldDemo onClose={() => setStarfieldOpen(false)} />
                </ErrorBoundary>
            ) : (
                <div className="flex flex-1 flex-col items-center w-full">
                    <header className="w-full max-w-5xl px-4 mt-5 mb-12 lg:mb-16">
                        <h1 className="text-3xl lg:text-5xl text-neutral-content/85 ubuntu-bold text-left mt-8">
                            Christian Waters
                        </h1>
                        <p className="text-lg lg:text-xl mt-3 text-neutral-content/85 text-left">
                            <img
                                src={canadaFlag}
                                alt=""
                                className="mr-2 inline-block h-[1em] w-auto align-[-0.15em]"
                            />
                            Music Visuals Developer
                        </p>
                    </header>

                    <div data-section="summary" className="w-full">
                        <section className="flex w-full justify-center">
                            <div className="flex flex-col mb-10 lg:mb-16 items-stretch w-full max-w-5xl px-4">
                                <h2 className="scroll-mt-28 text-2xl lg:text-3xl ubuntu-bold text-neutral-content/85 text-left">
                                    Summary
                                </h2>
                                <p className="text-base mt-4 ubuntu-regular text-neutral-content/75 text-left max-w-2xl">
                                    I started writing python scripts in 2020, then I got into webdev and making complex UIs with React. 
                                    Now I'm working on abstract music visuals.
                                </p>
                            </div>
                        </section>
                    </div>

                    <div data-section="projects" className="w-full">
                        <ErrorBoundary name="Projects">
                            <Projects
                                onLoadStarfield={openStarfield}
                                starfieldRowOpen={starfieldRowOpen}
                            />
                        </ErrorBoundary>
                    </div>

                    <div data-section="contact" className="w-full">
                        <ErrorBoundary name="Contact">
                            <Contact />
                        </ErrorBoundary>
                    </div>

                    <Footer />
                </div>
            )}
        </>
    );
}
