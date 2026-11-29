import { StarsBackground, ShootingStars } from "@/components/starfield";

const buttonClass = "btn btn-outline border-cyan-200/25 border-2 text-cyan-100";

export default function StarfieldDemo({ onClose }) {
    return (
        <div className="relative flex w-full flex-1 min-h-[calc(100dvh-5rem)] overflow-hidden bg-black">
            <StarsBackground />
            <ShootingStars />
            <div className="absolute inset-0 z-10 flex items-center justify-center">
                <button type="button" className={buttonClass} onClick={onClose}>
                    Go back
                </button>
            </div>
        </div>
    );
}
