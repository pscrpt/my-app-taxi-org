import React from 'react';
import Bottomnav from "../components/bottomnav"

const Language = () => {
    return (
        <div className="languagePageTaxi">

            {/* ===== HEADER ===== */}
            <a href="/profile" className='ii1'>
                <div className="languageHeaderTaxi">
                    <button className="languageBackTaxi">
                        <i className="fas fa-chevron-left"></i>
                    </button>
                    <h1>Выбор языка</h1>
                    <div className="spacer"></div>
                    <button className="languageApplyBtnTaxi">
                        <i className="fas fa-check"></i>
                    </button>
                </div></a>

            <p className="languageSubtitleTaxi">
                Выберите язык интерфейса приложения
            </p>

            <div className="languageListTaxi">

                <div className="languageItemTaxi ">
                    <div className="languageItemLeft">
                        <span className="languageFlagTaxi">🇷🇺</span>
                        <div className="languageItemContent">
                            <span className="languageNameTaxi">Русский</span>
                            <span className="languageNameEnTaxi">Русский</span>
                        </div>
                    </div>
                    <div className="languageCheckTaxi">
                        <i className="fas fa-check-circle"></i>
                    </div>
                </div>

                <div className="languageItemTaxi">
                    <div className="languageItemLeft">
                        <span className="languageFlagTaxi">🇬🇧</span>
                        <div className="languageItemContent">
                            <span className="languageNameTaxi">English</span>
                            <span className="languageNameEnTaxi">English</span>
                        </div>
                    </div>
                    <div className="languageCheckTaxi">
                        <i className="fas fa-check-circle"></i>
                    </div>
                </div>

                <div className="languageItemTaxi">
                    <div className="languageItemLeft">
                        <span className="languageFlagTaxi">🇺🇿</span>
                        <div className="languageItemContent">
                            <span className="languageNameTaxi">Oʻzbekcha</span>
                            <span className="languageNameEnTaxi">Oʻzbekcha</span>
                        </div>
                    </div>
                    <div className="languageCheckTaxi">
                        <i className="fas fa-check-circle"></i>
                    </div>
                </div>

                <div className="languageItemTaxi">
                    <div className="languageItemLeft">
                        <span className="languageFlagTaxi">🇰🇿</span>
                        <div className="languageItemContent">
                            <span className="languageNameTaxi">Қазақша</span>
                            <span className="languageNameEnTaxi">Қазақша</span>
                        </div>
                    </div>
                    <div className="languageCheckTaxi">
                        <i className="fas fa-check-circle"></i>
                    </div>
                </div>

                <div className="languageItemTaxi">
                    <div className="languageItemLeft">
                        <span className="languageFlagTaxi">🇩🇪</span>
                        <div className="languageItemContent">
                            <span className="languageNameTaxi">Deutsch</span>
                            <span className="languageNameEnTaxi">Deutsch</span>
                        </div>
                    </div>
                    <div className="languageCheckTaxi">
                        <i className="fas fa-check-circle"></i>
                    </div>
                </div>

                <div className="languageItemTaxi">
                    <div className="languageItemLeft">
                        <span className="languageFlagTaxi">🇹🇷</span>
                        <div className="languageItemContent">
                            <span className="languageNameTaxi">Türkçe</span>
                            <span className="languageNameEnTaxi">Türkçe</span>
                        </div>
                    </div>
                    <div className="languageCheckTaxi">
                        <i className="fas fa-check-circle"></i>
                    </div>
                </div>

                <div className="languageItemTaxi">
                    <div className="languageItemLeft">
                        <span className="languageFlagTaxi">🇪🇸</span>
                        <div className="languageItemContent">
                            <span className="languageNameTaxi">Español</span>
                            <span className="languageNameEnTaxi">Español</span>
                        </div>
                    </div>
                    <div className="languageCheckTaxi">
                        <i className="fas fa-check-circle"></i>
                    </div>
                </div>

            </div>

            <button className="languageApplyBtnFullTaxi">
                Применить
            </button>

            <Bottomnav />

        </div>
    );
};

export default Language;