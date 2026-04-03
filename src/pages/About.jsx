import React from "react";
import { useTranslation } from "react-i18next";
import "./About.css";

const About = () => {
    const { t } = useTranslation();

    const cards = [
        {
            title: t("missionTitle"),
            text: t("missionText"),
        },
        {
            title: t("visionTitle"),
            text: t("visionText"),
        },
        {
            title: t("valuesTitle"),
            text: t("valuesText"),
        },
    ];

    return (
        <div className="about-page">
            <h1 className="about-heading">{t("about")}</h1>
            <div className="cards-container">
                {cards.map((card, idx) => (
                    <div className="about-card" key={idx}>
                        <h3>{card.title}</h3>
                        <p>{card.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default About;