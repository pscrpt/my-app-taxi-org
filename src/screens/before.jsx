



import React, { useState } from "react";
import { location2 } from "../data/location2";

function Before() {
    const [selectedLocation2, setLocation2] = useState(null);

    function Next() {
        localStorage.setItem(
            "selectedLocation2",
            JSON.stringify(selectedLocation2)
        );
         window.location.href = "/vehicle";
    }

    return (
        <div className="locationPageTaxi">

            <h2>Выберите адрес</h2>

            {location2.map((i) => (
                <div
                    key={i.id}
                    className="locationItemTaxi"
                    onClick={() => setLocation2(i)}
                >
                    <div className="locationItemIconTaxi home">
                        <i className="fas fa-home"></i>
                    </div>

                    <div className="locationItemContentTaxi">
                        <span className="locationItemNameTaxi">{i.title}</span>
                        <span className="locationItemAddressTaxi">{i.street}</span>
                    </div>

                    {selectedLocation2?.id === i.id && (
                        <i className="fas fa-check-circle locationItemCheckTaxi"></i>
                    )}
                </div>
            ))}
            <button className="confirmLocationBtnTaxi" disabled={!selectedLocation2} onClick={Next}>
                <span>Подтвердить местоположение</span>
            </button>

        </div>
    );
}

export default Before;