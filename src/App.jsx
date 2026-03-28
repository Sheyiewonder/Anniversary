import { useState, useEffect, useRef } from "react";
import "./App.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
// import Gallery from "./Gallery.jsx";

const images = [
    "/adunanderi/1.png",
    "/adunanderi/2.png",
    "/adunanderi/3.png",
    "/adunanderi/4.png",
    "/adunanderi/5.png",
    "/adunanderi/6.png",
    "/adunanderi/7.png",
    "/adunanderi/8.png",
    "/adunanderi/9.png",
    "/adunanderi/10.png",
    "/adunanderi/11.png",    
    "/adunanderi/12.png",
    "/adunanderi/13.png",
    "/adunanderi/14.png",
    "/adunanderi/15.png",
    "/adunanderi/16.png",
    "/adunanderi/17.png",
    "/adunanderi/18.png",
    "/adunanderi/19.png",
    "/adunanderi/20.png",
    "/adunanderi/21.png",
    "/adunanderi/22.png", 
];

const profileImage = "/adunanderi/23.jpeg";

function App() {
    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem("theme");

        if (saved) return saved === "dark";

        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });

    useEffect(() => {
        const root = document.documentElement;

        if (darkMode) {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }

        localStorage.setItem("theme", darkMode ? "dark" : "light");
    }, [darkMode]);

    const [currentIndex, setCurrentIndex] = useState(1);
    const [isTransitioning, setIsTransitioning] = useState(true);

    const fullText = `Every moment with you feels like magic. You are my peace, my joy, the woman of my dreams, my forever baby ❤️ 
    Thank you for the beautiful memories we share on this journey to forever.`;
    const [displayedText, setDisplayedText] = useState("");

    //  for autoplay control
    const intervalRef = useRef(null);

    //  for swipe
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);


    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1));
    };

   
    const prevSlide = () => {
        setCurrentIndex((prev) => prev - 1);
    };


    // =========================
    //      PAUSE ON HOVER
    // =========================
    const pauseAutoPlay = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    };  

    const resumeAutoPlay = () => {
        pauseAutoPlay(); // prevent stacking
        intervalRef.current = setInterval(() => {
            setCurrentIndex((prev) => prev + 1);
        }, 3000);
    };

    // =========================
    //      SWIPE HANDLERS
    // =========================
    const handleTouchStart = (e) => {
        touchStartX.current = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e) => {
        touchEndX.current = e.changedTouches[0].screenX;

        const diff = touchStartX.current - touchEndX.current;

        if (diff > 50) nextSlide(); // swipe left
        if (diff < -50) prevSlide(); // swipe right
    };

    const extendedImages = [
        images[images.length - 1], // clone last
        ...images,
        images[0], // clone first
    ];

    const handleTransitionEnd = () => {
        if (currentIndex === extendedImages.length - 1) {
            // reached fake last → jump to real first
            setIsTransitioning(false);
            setCurrentIndex(1);
        }

        if (currentIndex === 0) {
            // reached fake first → jump to real last
            setIsTransitioning(false);
            setCurrentIndex(extendedImages.length - 2);
        }
    };      

    useEffect(() => {
        let i = 0;

        const interval = setInterval(() => {
            setDisplayedText(fullText.slice(0, i));
            i++;
            if (i > fullText.length) clearInterval(interval);
        }, 40);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (!isTransitioning) {
            requestAnimationFrame(() => {
                setIsTransitioning(true);
            });
        }
    }, [isTransitioning]);

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setCurrentIndex((prev) => prev + 1);
        }, 3000);
        
        return () => clearInterval(intervalRef.current);
    }, []);

    const realIndex = (currentIndex - 1 + images.length) % images.length;

    return (
        <div class={darkMode ? "dark" : ""}>
            <div className="pt-4 min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-pink-200 
                dark:from-gray-900 dark:via-gray-800  dark:to-black px-6 font-[Inter] 
                ">

                {/* <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-rose-200 
                    dark:from-gray-900 dark:via-gray-800 dark:to-black px-6 font-[Inter]"></div> */}

                {/* NAVBAR */}
                <div className="animate-fade-in flex justify-between items-center gap-2 backdrop-blur-md bg-white/30 dark:bg-gray-800/30 px-4 rounded-xl shadow-lg border-[#B9B5AC]/30 border-2 ">
                    <h2 className= "flex items-center gap-2 text-sm sm:text-lg md:text-xl font-semibold text-pink-500 my-2 sm:my-4">
                         <><img src={profileImage} alt="Profile" className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover inline-block mr-4 border-2 border-pink-400 shadow-lg shadow-black/50" /></>
                        Happy Anniversary Babe!
                    </h2>
                    {/* <button 
                        onClick= {() => setDarkMode(!darkMode)}
                        className="px-5 py-2 my-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md hover:scale-105 transition-all duration-300">                            
                        {darkMode ? "Light" : " Dark"}
                    </button> */}

                    <div 
                        onClick={() => setDarkMode(!darkMode)}
                        className={`w-12 h-7 sm:w-14 sm:h-8 flex items-center rounded-full p-1 cursor-pointer transition ${
                            darkMode ? "bg-pink-500" : "bg-gray-300"
                        }`}
                        >
                        <div
                            className={`bg-white w-5 h-5 sm:w-6 sm:h-6 rounded-full shadow-md transform transition ${
                            darkMode ? "translate-x-5 sm:translate-x-6" : ""
                            }`}
                        />
                        </div>

                    
                </div>

                {/* HERO SECTION */}
                <div className="w-full max-w-2xl h-auto mx-auto my-10 sm:my-16 p-4 sm:p-6 border-pink-500/30 border-2 bg-white/40 dark:bg-gray-800/40 backdrop-blur rounded-2xl shadow-lg">
                    
                    <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed min-h-[80px]">
                        <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-[Playfair_Display] text-pink-500 mb-4">
                            Eyinju mi,
                        </h1>
                        {displayedText}
                        <span className="animate-pulse">|</span>
                    </p>
                </div>
                    
                        {/* GALLERY */}
                        <div className="flex justify-center animate-fade-in gap-4 sm:gap-6 px-2 sm:px-3">
                        
                            <div
                                className="relative flex items-center justify-center h-[560px]"
                                onMouseEnter={pauseAutoPlay}
                                onMouseLeave={resumeAutoPlay}
                                onTouchStart={handleTouchStart}
                                onTouchEnd={handleTouchEnd}
                                >

                            {/* PREVIOUS */}
                            <img
                                onClick={prevSlide}
                                src={images[(realIndex - 1 + images.length) % images.length]}
                                className="hidden sm:block absolute left-1/2 -translate-x-[120%] 
                                w-[300px] h-[400px] lg:w-[420px] lg:h-[480px]
                                object-cover rounded-2xl opacity-60 blur-sm scale-90
                                z-10 transition-all duration-500 border-pink-500/30 border-2"
                            />

                            <img
                                onClick={nextSlide}
                                src={images[(realIndex + 1) % images.length]}
                                className="hidden sm:block absolute left-1/2 translate-x-[20%] 
                                w-[300px] h-[400px] lg:w-[420px] lg:h-[480px]
                                object-cover rounded-2xl opacity-60 blur-sm scale-90
                                z-10 transition-all duration-500 border-pink-500/30 border-2"
                            />

                            {/* MAIN SLIDER */}
                            <div className="relative w-[85vw] max-w-[420px] aspect-[3/4] overflow-hidden mx-auto z-20">

                                {/* TRACK */}
                                <div
                                    onTransitionEnd={handleTransitionEnd}
                                    className="flex h-full"
                                    style={{
                                        transform: `translateX(-${currentIndex * 100}%)`,
                                        transition: isTransitioning ? "transform 0.5s ease-in-out" : "none",
                                    }}
                                    >
                                    {extendedImages.map((img, index) => {
                                        const isCurrent = index === currentIndex; // check if it's the currently centered slide

                                        return (
                                            <div key={index} className= {`flex-shrink-0 w-full h-full ${
                                                isCurrent ? "border-2 border-pink-500/30 rounded-2xl" : ""
                                                }`}
                                                >
                                                <img
                                                    src={img}
                                                    className={`w-full h-full object-cover rounded-2xl transition-transform duration-500
                                                    `}
                                                />
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* BUTTONS */}
                                <button
                                onClick={prevSlide}
                                className="absolute left-2 sm:left-3 inset-y-0 flex items-center z-20"
                                >
                                    <div className= "bg-pink-500/70 p-2 rounded-full">
                                        <ChevronLeft className="text-white" />
                                    </div>
                                </button>

                                <button
                                onClick={nextSlide}
                                className="absolute right-2 sm:right-3 inset-y-0 flex items-center z-20"
                                >
                                    <div className= "bg-pink-500/70 p-2 rounded-full">
                                        <ChevronRight className="text-white" />
                                    </div>
                                </button>

                                {/* DOTS */}
                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 bg-black/30 backdrop-blur px-3 py-1 rounded-full">
                                {images.map((_, index) => (
                                    <div
                                    key={index}
                                    className={`w-1.5 h-1.5 rounded-full ${
                                        index === realIndex ? "bg-pink-500/70" : "bg-white/60"
                                    }`}
                                    />
                                ))}
                                </div>
                            </div>

                          
                            </div>
                        </div>  
                        <div className="py-20"></div>
            </div>

            <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                <div className="animate-ping text-pink-300 absolute top-20 left-10">❤️</div>
                <div className="animate-bounce text-pink-400 absolute bottom-20 right-10">💖</div>
            </div>
        </div>

    );
}

export default App;