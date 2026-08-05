const decorations = [
    { symbol: "♡", className: "decoration decoration--1" },
    { symbol: "✦", className: "decoration decoration--2" },
    { symbol: "♥", className: "decoration decoration--3" },
    { symbol: "୨୧", className: "decoration decoration--4" },
    { symbol: "✧", className: "decoration decoration--5" },
    { symbol: "☁", className: "decoration decoration--6" },
    { symbol: "♡", className: "decoration decoration--7" },
    { symbol: "✿", className: "decoration decoration--8" },
];

function FloatingDecorations() {
    return (
        <div className="floating-decorations" aria-hidden="true">
            {decorations.map((decoration, index) => (
                <span className={decoration.className} key={index}>
          {decoration.symbol}
        </span>
            ))}

            <div className="bottom-cloud bottom-cloud--left" />
            <div className="bottom-cloud bottom-cloud--middle" />
            <div className="bottom-cloud bottom-cloud--right" />
        </div>
    );
}

export default FloatingDecorations;