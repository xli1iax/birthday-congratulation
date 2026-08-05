import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import oleh from "../assets/photos/oleh.png";

export default function BackgroundCharacters() {
    const [eyes, setEyes] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (event) => {
            const x = (event.clientX / window.innerWidth - 0.5) * 6;
            const y = (event.clientY / window.innerHeight - 0.5) * 4;

            setEyes({ x, y });
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <div className="background-characters">
            {/* Кот выглядывает сверху */}
            <motion.div
                className="watching-cat"
                initial={{ y: -110 }}
                animate={{ y: 0 }}
                transition={{
                    delay: 0.7,
                    duration: 0.9,
                    type: "spring",
                    stiffness: 90,
                    damping: 12,
                }}
            >
                <div className="cat-ear cat-ear-left">
                    <div className="cat-ear-inner" />
                </div>

                <div className="cat-ear cat-ear-right">
                    <div className="cat-ear-inner" />
                </div>

                <div className="cat-head">
                    <div className="cat-stripe cat-stripe-one" />
                    <div className="cat-stripe cat-stripe-two" />
                    <div className="cat-stripe cat-stripe-three" />

                    <div className="cat-eye cat-eye-left">
                        <span
                            style={{
                                transform: `translate(${eyes.x}px, ${eyes.y}px)`,
                            }}
                        />
                    </div>

                    <div className="cat-eye cat-eye-right">
                        <span
                            style={{
                                transform: `translate(${eyes.x}px, ${eyes.y}px)`,
                            }}
                        />
                    </div>

                    <div className="cat-cheek cat-cheek-left" />
                    <div className="cat-cheek cat-cheek-right" />

                    <div className="cat-nose" />

                    <div className="cat-mouth">
                        <span className="cat-mouth-left" />
                        <span className="cat-mouth-right" />
                    </div>

                    <div className="cat-whiskers cat-whiskers-left">
                        <span />
                        <span />
                        <span />
                    </div>

                    <div className="cat-whiskers cat-whiskers-right">
                        <span />
                        <span />
                        <span />
                    </div>
                </div>

                <div className="cat-paw cat-paw-left">
                    <span />
                    <span />
                    <span />
                </div>

                <div className="cat-paw cat-paw-right">
                    <span />
                    <span />
                    <span />
                </div>
            </motion.div>

            {/* Олег идёт по нижнему краю экрана */}
            <motion.div
                className="walking-person"
                initial={{ x: 0 }}
                animate={{
                    x: [
                        0,
                        "calc(100vw - 250px)",
                        0,
                    ],
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                    times: [0, 0.5, 1],
                }}
            >
                <motion.div
                    className="walking-person-inner"
                    animate={{
                        y: [0, -5, 0],
                        rotate: [-1, 1, -1],
                    }}
                    transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <img
                        src={oleh}
                        alt="Олег идёт смотреть сайт"
                        className="walking-person-image"
                    />

                    <div className="walking-person-message">
                        Ат мажика до силяна…
                        Кали мажик закриває глаза,
                        <br />
                        То баче як тебе силян на "Дельті" ката…
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}