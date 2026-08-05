import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    FaArrowLeft,
    FaHeart,
    FaFolder,
    FaFolderOpen,
    FaTimes,
    FaChevronLeft,
    FaChevronRight,
    FaPlay,
    FaImage,
} from "react-icons/fa";

import FloatingDecorations from "../components/FloatingDecorations";
import TimelineDuck from "../components/TimelineDuck";
import { timelineData } from "../data/timelineData";

function JourneyPage() {
    const navigate = useNavigate();

    const [selectedStage, setSelectedStage] = useState(null);
    const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

    const videoRef = useRef(null);
    const thumbnailsRef = useRef(null);

    const currentMedia =
        selectedStage?.media?.[currentMediaIndex] ?? null;

    const openGallery = (stage) => {
        setSelectedStage(stage);
        setCurrentMediaIndex(0);
    };

    const closeGallery = () => {
        if (videoRef.current) {
            videoRef.current.pause();
        }

        setSelectedStage(null);
        setCurrentMediaIndex(0);
    };

    const showPreviousMedia = () => {
        if (!selectedStage?.media?.length) {
            return;
        }

        setCurrentMediaIndex((currentIndex) => {
            if (currentIndex === 0) {
                return selectedStage.media.length - 1;
            }

            return currentIndex - 1;
        });
    };

    const showNextMedia = () => {
        if (!selectedStage?.media?.length) {
            return;
        }

        setCurrentMediaIndex((currentIndex) => {
            if (currentIndex === selectedStage.media.length - 1) {
                return 0;
            }

            return currentIndex + 1;
        });
    };

    /*
     * Автоматически запускаем выбранное видео
     * и выставляем громкость на 50%.
     */
    useEffect(() => {
        if (
            currentMedia?.type !== "video" ||
            !videoRef.current
        ) {
            return;
        }

        const video = videoRef.current;

        video.volume = 0.5;
        video.currentTime = 0;

        const playPromise = video.play();

        if (playPromise !== undefined) {
            playPromise.catch(() => {
                /*
                 * Safari и другие браузеры иногда запрещают
                 * автоматический запуск видео со звуком.
                 * В таком случае пользователь сможет нажать Play.
                 */
            });
        }

        return () => {
            video.pause();
        };
    }, [currentMedia]);

    /*
     * Автоматически прокручиваем ленту так,
     * чтобы активная миниатюра оставалась видимой.
     */
    useEffect(() => {
        const thumbnailsContainer = thumbnailsRef.current;

        if (!thumbnailsContainer) {
            return;
        }

        const activeThumbnail =
            thumbnailsContainer.querySelector(
                ".gallery-thumbnail-active"
            );

        activeThumbnail?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
        });
    }, [currentMediaIndex]);

    /*
     * Управление клавиатурой:
     * Escape — закрыть;
     * стрелки — листать.
     */
    useEffect(() => {
        if (!selectedStage) {
            return;
        }

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeGallery();
            }

            if (event.key === "ArrowLeft") {
                showPreviousMedia();
            }

            if (event.key === "ArrowRight") {
                showNextMedia();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedStage]);

    return (
        <section className="page journey-page">
            <FloatingDecorations />

            <button
                className="back-button"
                type="button"
                onClick={() => navigate("/")}
                aria-label="Повернутись до привітання"
            >
                <FaArrowLeft />
                <span>Назад</span>
            </button>

            <div className="journey-content">
                <header className="page-header">
                    <p className="eyebrow">
                        <FaHeart />
                        Наша історія
                        <FaHeart />
                    </p>

                    <h1>Шлях, який привів нас сюди</h1>

                    <p className="page-description">
                        Моментики, які відбувались під час нашого
                        спілкування. Бім бім бам бам.
                    </p>
                </header>

                <div className="timeline">
                    <TimelineDuck />
                    <div className="timeline-road" />

                    {timelineData.map((stage, index) => {
                        const imagesCount = stage.media.filter(
                            (item) => item.type === "image"
                        ).length;

                        const videosCount = stage.media.filter(
                            (item) => item.type === "video"
                        ).length;

                        return (
                            <article
                                className={`timeline-stage ${
                                    index % 2 === 0
                                        ? "timeline-stage-left"
                                        : "timeline-stage-right"
                                }`}
                                key={stage.id}
                            >
                                <div className="timeline-marker">
                                    <span>{index + 1}</span>
                                </div>

                                <button
                                    className="timeline-folder-card"
                                    type="button"
                                    onClick={() => openGallery(stage)}
                                >
                                    <div className="folder-icon">
                                        <FaFolder className="folder-closed" />
                                        <FaFolderOpen className="folder-open" />
                                    </div>

                                    <div className="timeline-card-text">
                                        <span className="timeline-year">
                                            {stage.year}
                                        </span>

                                        <h2>{stage.title}</h2>

                                        <p>{stage.description}</p>

                                        <span className="timeline-open-hint">
                                            Відкрити спогади
                                        </span>
                                    </div>

                                    <div className="timeline-media-count">
                                        {imagesCount > 0 && (
                                            <span>
                                                <FaImage />
                                                {imagesCount}
                                            </span>
                                        )}

                                        {videosCount > 0 && (
                                            <span>
                                                <FaPlay />
                                                {videosCount}
                                            </span>
                                        )}
                                    </div>
                                </button>
                            </article>
                        );
                    })}
                </div>

                <button
                    className="main-button journey-final-button"
                    type="button"
                    onClick={() => navigate("/video")}
                >
                    Перейти до фінальної частини
                    <span>✦</span>
                </button>
            </div>

            {selectedStage && currentMedia && (
                <div
                    className="gallery-overlay"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Галерея: ${selectedStage.title}`}
                    onClick={closeGallery}
                >
                    <div
                        className="gallery-modal"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            className="gallery-close"
                            type="button"
                            onClick={closeGallery}
                            aria-label="Закрити галерею"
                        >
                            <FaTimes />
                        </button>

                        <div className="gallery-heading">
                            <span>{selectedStage.year}</span>
                            <h2>{selectedStage.title}</h2>
                            <p>{selectedStage.description}</p>
                        </div>

                        <div className="gallery-media-wrapper">
                            {selectedStage.media.length > 1 && (
                                <button
                                    className="gallery-arrow gallery-arrow-left"
                                    type="button"
                                    onClick={showPreviousMedia}
                                    aria-label="Попередній спогад"
                                >
                                    <FaChevronLeft />
                                </button>
                            )}

                            {currentMedia.type === "image" && (
                                <img
                                    className="gallery-media gallery-image"
                                    src={currentMedia.src}
                                    alt={
                                        currentMedia.alt ||
                                        `${selectedStage.title}, фотографія ${
                                            currentMediaIndex + 1
                                        }`
                                    }
                                />
                            )}

                            {currentMedia.type === "video" && (
                                <video
                                    ref={videoRef}
                                    key={currentMedia.src}
                                    className="gallery-media gallery-video"
                                    src={currentMedia.src}
                                    controls
                                    autoPlay
                                    playsInline
                                    preload="auto"
                                    poster={currentMedia.poster}
                                >
                                    Ваш браузер не підтримує відео.
                                </video>
                            )}

                            {selectedStage.media.length > 1 && (
                                <button
                                    className="gallery-arrow gallery-arrow-right"
                                    type="button"
                                    onClick={showNextMedia}
                                    aria-label="Наступний спогад"
                                >
                                    <FaChevronRight />
                                </button>
                            )}
                        </div>

                        <div className="gallery-counter">
                            {currentMediaIndex + 1} /{" "}
                            {selectedStage.media.length}
                        </div>

                        <div
                            className="gallery-thumbnails"
                            ref={thumbnailsRef}
                        >
                            {selectedStage.media.map(
                                (mediaItem, index) => (
                                    <button
                                        className={`gallery-thumbnail ${
                                            currentMediaIndex === index
                                                ? "gallery-thumbnail-active"
                                                : ""
                                        }`}
                                        type="button"
                                        key={mediaItem.id}
                                        onClick={() =>
                                            setCurrentMediaIndex(index)
                                        }
                                        aria-label={`Відкрити спогад ${
                                            index + 1
                                        }`}
                                    >
                                        {mediaItem.type === "image" ? (
                                            <img
                                                src={mediaItem.src}
                                                alt=""
                                            />
                                        ) : (
                                            <div className="video-thumbnail">
                                                {mediaItem.poster ? (
                                                    <img
                                                        src={
                                                            mediaItem.poster
                                                        }
                                                        alt=""
                                                    />
                                                ) : (
                                                    <div className="video-thumbnail-background">
                                                        <FaPlay />
                                                    </div>
                                                )}

                                                <span className="video-thumbnail-icon">
                                                    <FaPlay />
                                                </span>
                                            </div>
                                        )}
                                    </button>
                                )
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default JourneyPage;