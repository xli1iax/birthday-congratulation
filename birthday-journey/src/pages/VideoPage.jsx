import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
    FaArrowLeft,
    FaGift,
    FaHeart,
    FaBookOpen,
} from "react-icons/fa";

import FloatingDecorations from "../components/FloatingDecorations";

function VideoPage() {
    const navigate = useNavigate();

    const [clickCount, setClickCount] = useState(0);
    const [isShaking, setIsShaking] = useState(false);
    const [isOpened, setIsOpened] = useState(false);

    const openGift = () => {
        if (isOpened || isShaking) {
            return;
        }

        setClickCount((currentCount) => currentCount + 1);
        setIsShaking(true);

        window.setTimeout(() => {
            setIsShaking(false);

            if (clickCount >= 1) {
                setIsOpened(true);

                confetti({
                    particleCount: 160,
                    spread: 90,
                    startVelocity: 45,
                    origin: {
                        x: 0.5,
                        y: 0.58,
                    },
                });

                window.setTimeout(() => {
                    confetti({
                        particleCount: 90,
                        angle: 60,
                        spread: 70,
                        origin: {
                            x: 0,
                            y: 0.65,
                        },
                    });

                    confetti({
                        particleCount: 90,
                        angle: 120,
                        spread: 70,
                        origin: {
                            x: 1,
                            y: 0.65,
                        },
                    });
                }, 250);
            }
        }, 650);
    };

    const resetGift = () => {
        setClickCount(0);
        setIsOpened(false);
        setIsShaking(false);
    };

    return (
        <section className="page gift-page">
            <FloatingDecorations />

            <button
                className="back-button"
                type="button"
                onClick={() => navigate("/journey")}
                aria-label="Повернутися до нашої історії"
            >
                <FaArrowLeft />
                <span>Назад</span>
            </button>

            <div className="gift-page-content">
                <header className="gift-header">
                    <p className="eyebrow">
                        <FaHeart />
                        Фінальний сюрприз
                        <FaHeart />
                    </p>

                    <h1>
                        Залишився ще один
                        <br />
                        маленький подарунок
                    </h1>

                    <p>
                        Натисни на коробочку. Можливо, вона відкриється
                        не з першого разу 👀
                    </p>
                </header>

                <div className="gift-stage">
                    <AnimatePresence mode="wait">
                        {!isOpened ? (
                            <motion.button
                                key="closed-gift"
                                className={`gift-box ${
                                    isShaking ? "gift-box-shaking" : ""
                                }`}
                                type="button"
                                onClick={openGift}
                                aria-label="Відкрити подарунок"
                                initial={{
                                    opacity: 0,
                                    scale: 0.7,
                                    y: 40,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    y: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    scale: 1.3,
                                }}
                                whileHover={{
                                    scale: 1.04,
                                    y: -5,
                                }}
                                whileTap={{
                                    scale: 0.96,
                                }}
                            >
                                <span className="gift-box-lid">
                                    <span className="gift-bow">
                                        <span className="gift-bow-left" />
                                        <span className="gift-bow-center" />
                                        <span className="gift-bow-right" />
                                    </span>
                                </span>

                                <span className="gift-box-body">
                                    <span className="gift-ribbon-vertical" />
                                    <span className="gift-ribbon-horizontal" />

                                    <FaGift className="gift-box-icon" />
                                </span>
                            </motion.button>
                        ) : (
                            <motion.div
                                key="opened-gift"
                                className="opened-gift"
                                initial={{
                                    opacity: 0,
                                    scale: 0.65,
                                    rotate: -4,
                                }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    rotate: 0,
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 130,
                                    damping: 14,
                                }}
                            >
                                <motion.div
                                    className="opened-gift-icon"
                                    initial={{
                                        y: 30,
                                        rotate: -8,
                                    }}
                                    animate={{
                                        y: [0, -8, 0],
                                        rotate: [-3, 3, -3],
                                    }}
                                    transition={{
                                        y: {
                                            duration: 1.7,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                        },
                                        rotate: {
                                            duration: 1.7,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                        },
                                    }}
                                >
                                    <FaBookOpen />
                                </motion.div>

                                <p className="opened-gift-label">
                                    Сюрприз розкрито ✨
                                </p>

                                <h2>
                                    Твої книжечки скоро
                                    <br />
                                    приїдуть до тебе 📚💗
                                </h2>

                                <p className="opened-gift-text">
                                    А поки що вони вже дуже стараються
                                    якнайшвидше дістатися до свого нового
                                    власника.
                                </p>

                                <button
                                    className="gift-again-button"
                                    type="button"
                                    onClick={resetGift}
                                >
                                    Відкрити ще раз
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {!isOpened && (
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={clickCount}
                                className="gift-hint"
                                initial={{
                                    opacity: 0,
                                    y: 8,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                    y: -8,
                                }}
                            >
                                {clickCount === 0 && "Натисни на подарунок"}

                                {clickCount === 1 &&
                                    "Хмм… здається, треба ще раз 😌"}

                                {clickCount >= 2 &&
                                    "Зараз-зараз, майже відкрилось!"}
                            </motion.div>
                        </AnimatePresence>
                    )}
                </div>
            </div>
        </section>
    );
}

export default VideoPage;