import React, { useState } from "react";
import { location } from "../data/location";

function From() {
    const [selectedLocation, setLocation] = useState(null);

    function Next() {
        localStorage.setItem(
            "selectedLocation1",
            JSON.stringify(selectedLocation)
        );

        window.location.href = "/before";
    }

    return (
        <div className="locationPageTaxi">

            <h2>Выберите адрес</h2>

            {location.map((i) => (
                <div
                    key={i.id}
                    className="locationItemTaxi my-link"
                    onClick={() => setLocation(i)}
                >

                    <div className="locationItemIconTaxi home">
                        <i className="fas fa-home"></i>
                    </div>

                    <div className="locationItemContentTaxi">
                        <span className="locationItemNameTaxi">
                            {i.title}
                        </span>

                        <span className="locationItemAddressTaxi">
                            {i.street}
                        </span>
                    </div>

                    {selectedLocation?.id === i.id && (
                        <i className="fas fa-check-circle locationItemCheckTaxi"></i>
                    )}

                </div>
            ))}

            <button
                className="confirmLocationBtnTaxi"
                disabled={!selectedLocation}
                onClick={Next}
            >
                <span>Подтвердить местоположение</span>
            </button>

        </div>
    );
}

export default From;