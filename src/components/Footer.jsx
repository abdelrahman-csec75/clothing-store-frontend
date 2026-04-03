import React from "react";
import { useTranslation } from "react-i18next";
import "./Footer.css";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-container">
        
        <div className="footer-section">
          <h3 className="footer-logo">{t("brand")}</h3>
          <p>{t("tagline")}</p>
        </div>

        <div className="footer-section">
          <h4>{t("quickLinks")}</h4>
          <ul>
            <li><a href="/">{t("home")}</a></li>
            <li><a href="/shop">{t("shop")}</a></li>
            <li><a href="/about">{t("about")}</a></li>
            <li><a href="/contact">{t("contact")}</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>{t("followUs")}</h4>
          <div className="social-icons">
            <a href="#">{t("instagram")}</a>
            <a href="#">{t("facebook")}</a>
            <a href="#">{t("twitter")}</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} {t("brand")}. {t("rights")}
      </div>
    </footer>
  );
};

export default Footer;