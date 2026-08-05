import {
    motion,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";
import { useRef } from "react";

export default function TimelineDuck() {
    const timelineRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ["start center", "end center"],
    });

    const duckY = useTransform(
        scrollYProgress,
        [0, 1],
        ["0%", "100%"]
    );

    const smoothDuckY = useSpring(duckY, {
        stiffness: 90,
        damping: 22,
        mass: 0.7,
    });

    return (
        <div
            ref={timelineRef}
            className="timeline-duck-track"
        >
            <motion.div
                className="timeline-duck"
                style={{ top: smoothDuckY }}
            >
                <motion.div
                    className="timeline-duck-body"
                    animate={{
                        y: [0, -4, 0],
                        rotate: [-3, 3, -3],
                    }}
                    transition={{
                        duration: 0.45,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    🦆
                </motion.div>

                <div className="timeline-duck-cloud">
                    ідемо далі
                </div>
            </motion.div>
        </div>
    );
}