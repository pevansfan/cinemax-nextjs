// components/ui/blur-circles-background.tsx
interface BlurCirclesBackgroundProps {
    redSize?: number;
    whiteSize?: number;
    redBlur?: number;
    whiteBlur?: number;
    redTop?: number;
    whiteTop?: number;
}

export default function BlurCirclesBackground({
    redSize = 300,
    whiteSize = 300,
    redBlur = 120,
    whiteBlur = 120,
    redTop = 0,
    whiteTop = 0,
}: BlurCirclesBackgroundProps) {
    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
            {/* Cercle rouge (coin gauche) */}
            <div
                className="absolute rounded-full bg-red-500 opacity-70"
                style={{
                    width: redSize,
                    height: redSize,
                    top: redTop,
                    left: -(redSize / 2), // touche exactement le bord gauche
                    filter: `blur(${redBlur}px)`,
                }}
            />

            {/* Cercle blanc (coin droit) */}
            <div
                className="absolute rounded-full bg-white opacity-60"
                style={{
                    width: whiteSize,
                    height: whiteSize,
                    top: whiteTop,
                    right: -(whiteSize / 2), // touche exactement le bord droit
                    filter: `blur(${whiteBlur}px)`,
                }}
            />
        </div>
    );
}
