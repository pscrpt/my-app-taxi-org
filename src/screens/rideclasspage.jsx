import React, { useState } from "react";
import Bottomnav from "../components/bottomnav";

const Rideclasspage = () => {
    const [economy, setEconomy] = useState("");
    const [comfort, setComfort] = useState("");
    const [business, setBusiness] = useState("");

   function Next() {
    localStorage.setItem("economy", economy);
    localStorage.setItem("comfort", comfort);
    localStorage.setItem("business", business);

    window.location.href = "/vehicle";
}
    return (
        <div className="priceEditorPageTaxi">

            <div className="priceEditorHeaderTaxi">
                <h1>Редактор цен</h1>
                <div className="spacer"></div>
            </div>

            <div className="priceEditorCardTaxi">
                <div className="priceEditorCardHeaderTaxi">
                    <div className="priceEditorClassIconTaxi economy">
                        <i className="fas fa-car"></i>
                    </div>
                    <div className="priceEditorClassTitleTaxi">
                        <span className="priceEditorClassNameTaxi">Эконом</span>
                        <span className="priceEditorClassDescTaxi">Базовый класс</span>
                    </div>
                </div>

                <div className="priceEditorInputsTaxi">
                    <div onClick={() => setEconomy("1200")} className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Максимальная цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value="1200"
                            readOnly
                        />
                    </div>

                    <div onClick={() => setEconomy("80")} className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Минимальная цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value="80"
                            readOnly
                        />
                    </div>

                    <div onClick={() => setEconomy("450")} className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Средняя цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value="450"
                            readOnly
                        />
                    </div>

                    <div className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Другая цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value={economy}
                            onChange={(e) => setEconomy(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="priceEditorCardTaxi">
                <div className="priceEditorCardHeaderTaxi">
                    <div className="priceEditorClassIconTaxi comfort">
                        <i className="fas fa-car-side"></i>
                    </div>
                    <div className="priceEditorClassTitleTaxi">
                        <span className="priceEditorClassNameTaxi">Комфорт</span>
                        <span className="priceEditorClassDescTaxi">Повышенный комфорт</span>
                    </div>
                </div>

                <div className="priceEditorInputsTaxi">
                    <div onClick={() => setComfort("1800")} className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Максимальная цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value="1800"
                            readOnly
                        />
                    </div>

                    <div onClick={() => setComfort("120")} className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Минимальная цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value="120"
                            readOnly
                        />
                    </div>

                    <div onClick={() => setComfort("650")} className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Средняя цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value="650"
                            readOnly
                        />
                    </div>

                    <div className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Другая цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value={comfort}
                            onChange={(e) => setComfort(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="priceEditorCardTaxi">
                <div className="priceEditorCardHeaderTaxi">
                    <div className="priceEditorClassIconTaxi business">
                        <i className="fas fa-car-side"></i>
                    </div>
                    <div className="priceEditorClassTitleTaxi">
                        <span className="priceEditorClassNameTaxi">Бизнес</span>
                        <span className="priceEditorClassDescTaxi">Премиум обслуживание</span>
                    </div>
                </div>

                <div className="priceEditorInputsTaxi">
                    <div onClick={() => setBusiness("2500")} className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Максимальная цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value="2500"
                            readOnly
                        />
                    </div>

                    <div onClick={() => setBusiness("180")} className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Минимальная цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value="180"
                            readOnly
                        />
                    </div>

                    <div onClick={() => setBusiness("900")} className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Средняя цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value="900"
                            readOnly
                        />
                    </div>

                    <div className="priceEditorInputGroupTaxi">
                        <label className="priceEditorLabelTaxi">Другая цена</label>
                        <input
                            type="number"
                            className="priceEditorInputTaxi"
                            value={business}
                            onChange={(e) => setBusiness(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <button className="priceEditorSaveBtnTaxi" onClick={Next}>
                <i className="fas fa-save"></i>
                <span>Сохранить изменения</span>
            </button>

            <Bottomnav />
        </div>
    );
};

export default Rideclasspage;