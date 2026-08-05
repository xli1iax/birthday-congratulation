import { Routes, Route } from "react-router-dom";

import BackgroundCharacters from "./components/BackgroundCharacters";
import WelcomePage from "./pages/WelcomePage";
import JourneyPage from "./pages/JourneyPage";
import VideoPage from "./pages/VideoPage";

function App() {
    return (
        <Routes>
            <Route
                path="/"
                element={
                    <>
                        <BackgroundCharacters />
                        <WelcomePage />
                    </>
                }
            />

            <Route
                path="/journey"
                element={<JourneyPage />}
            />

            <Route
                path="/video"
                element={<VideoPage />}
            />
        </Routes>
    );
}

export default App;