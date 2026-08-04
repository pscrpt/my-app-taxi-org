import React, { useState, useEffect } from "react";
import { location as locations } from "../data/location";

const From = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedLocation, setSelectedLocation] = useState(null);
    const [items, setItems] = useState([]);

    useEffect(() => {
        const id = localStorage.getItem("id");

        if (!id) {
            window.location.href = "/";
            return;
        }

        setItems(locations);
    }, []);

    function Next() {
        if (!selectedLocation) {
            alert("Выберите местоположение");
            return;
        }

        localStorage.setItem("selectedLocation1", selectedLocation);
        window.location.href = "/vehicle";
    }

    return (
        <div className="locationPageTaxi">

            <div className="locationHeaderTaxi">
                <button
                    className="locationBackTaxi"
                    onClick={() => window.history.back()}
                >
                    ←
                </button>

                <h1>Выбор местоположения</h1>

                <button
                    className="locationCloseTaxi"
                    onClick={() => window.location.href = "/page"}
                >
                    ✕
                </button>
            </div>

            <div className="locationSearchTaxi">
                <input
                    type="text"
                    placeholder="Поиск адреса..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="locationSectionTaxi">

                <h3 className="locationSectionTitleTaxi">
                    Недавние места
                </h3>

                {items
                    .filter((i) =>
                        i.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        i.street.toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .map((i) => (
                        <div
                            key={i.id}
                            className={`locationItemTaxi ${
                                selectedLocation === i.title ? "active" : ""
                            }`}
                            onClick={() => setSelectedLocation(i.title)}
                        >
                            <div className="locationItemIconTaxi">
                                🏠
                            </div>

                            <div className="locationItemContentTaxi">
                                <span className="locationItemNameTaxi">
                                    {i.title}
                                </span>

                                <span className="locationItemAddressTaxi">
                                    {i.street}
                                </span>
                            </div>

                            {selectedLocation === i.title && (
                                <span>✔</span>
                            )}
                        </div>
                    ))}

            </div>

            <button
                className="confirmLocationBtnTaxi"
                disabled={!selectedLocation}
                onClick={Next}
            >
                Подтвердить местоположение
            </button>

        </div>
    );
};

export default From;