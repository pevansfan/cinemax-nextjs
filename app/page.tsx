import BlurCirclesBackground from "./ui/blur-circles-background";
import ButtonText from "./ui/buttons/button-text";


export default function Home() {
    return (
        <main className="container-block flex h-[90vh] relative">
            {/* Background */}
            <BlurCirclesBackground
                redSize={800}
                whiteSize={800}
                redBlur={150}
                whiteBlur={150}
                redTop={500}
                whiteTop={-500}
            />

            {/* Contenu */}
            <div className="relative z-10 flex flex-col gap-6 w-full pt-6 pb-6">
                <p className="text-2xl">Enjoy Streaming Today</p>
                <h1 className="text-8xl leading-[1.2]">
                    Welcome to Your Streaming Platform of Choice
                </h1>
                <p className="text-lg text-gray-300">
                    Discover a world of entertainment at your fingertips. Stream
                    your favorite movies and TV shows anytime, anywhere.
                </p>
                <div className="flex items-center gap-4">
                    <ButtonText className="bg-(--primary-color) text-white">Subscribe</ButtonText>
                    <ButtonText className="bg-transparent border border-white text-white">
                        Join Us Now
                    </ButtonText>
                </div>
                <div className="flex gap-12 mt-12">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl">250+</h2>
                        <p className="text-lg text-gray-300">Movies Available</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl">100+</h2>
                        <p className="text-lg text-gray-300">TV Shows Available</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl">4.8/5</h2>
                        <p className="text-lg text-gray-300">User Rating</p>
                    </div>
                </div>
            </div>
        </main>
    );
}

