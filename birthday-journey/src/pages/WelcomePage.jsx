import { useNavigate } from "react-router-dom";
import FloatingDecorations from "../components/FloatingDecorations";

function WelcomePage() {
    const navigate = useNavigate();

    return (
        <section className="page welcome-page">
            <FloatingDecorations />

            <div className="welcome-card">
                <p className="eyebrow">Для тебе ♡</p>

                <h1>З Днем Народження</h1>

                <p className="welcome-text">
                    Навіть не знаю як тебе назвати, в телеграмі стільки раз тобі імʼя міняла та і в житті рими підбирала хахах
                    Так що скажемо по базі спочатку <h5>Анька-встанька</h5> Вітаю Тебе моя кохана жинко з твоїм 20 днем народження.
                    Бажаю тобі щастя, міцного здоровʼя, побільше грошиків та нормального пацанчика. Хочу щоб усі твої мрії збувались якнайшвидше, а цілі досягались настільки легко наскільки це можливо.
                    Короче анюсік всього тобі найкращого, говорю це від щирого серця. Абнімаю мая бейба.
                </p>

                <button
                    className="main-button"
                    type="button"
                    onClick={() => navigate("/journey")}
                >
                   Продовжити шлях
                    <span>✦</span>
                </button>
            </div>
        </section>
    );
}

export default WelcomePage;