import { useEffect, useState } from "react";
import Bottomnav from "../components/bottomnav";
import { tarifs } from "../data/tarifs";

function Vehicle() {

    const [items, setItems] = useState([]);
    const [selectedTarif, setSelectedTarif] = useState(null);

    useEffect(() => {
        const id = localStorage.getItem("id");

        if (!id) {
            window.location.href = "/";
            return;
        }

        setItems(tarifs);

    }, []);





    const selectedLocation1 = JSON.parse(
        localStorage.getItem("selectedLocation1")
    );

    const selectedLocation2 = JSON.parse(
        localStorage.getItem("selectedLocation2")
    );


    function SaveTarif() {

        if (!selectedTarif) {
            alert("Выберите тариф");
            return;
        }

        const totalPrice = selectedTarif.price * selectedLocation2?.distance;

        const data = {
            id: selectedTarif.id,
            title: selectedTarif.title,
            price: selectedTarif.price,
            totalPrice: totalPrice
        };


        localStorage.setItem(
            "selectedTarif",
            JSON.stringify(data)
        );


        window.location.href = "/pay";
    }

    useEffect(() => {
        if (!selectedLocation1 || !selectedLocation2) {
            window.location.href = "/page";
        }
    }, [selectedLocation1, selectedLocation2]);


    return (
        <div className="vehicleTaxi">


            <div className="mapTopTaxi">

                <a href="/page">
                    <button className="backTaxi">
                        ←
                    </button>
                </a>


                <div className="routeTaxi">


                    <div className="routeItemTaxi">

                        <div>
                            🟣
                        </div>

                        <p>
                            {selectedLocation1?.title}, {selectedLocation1?.street}
                        </p>

                    </div>



                    <div className="routeLineTaxi"></div>



                    <div className="routeItemTaxi">

                        <div>
                            🔴
                        </div>

                        <p>
                            {selectedLocation2?.title}, {selectedLocation2?.street}, <big><big><b><b>{selectedLocation2?.distance}</b></b></big></big><b>км</b>
                        </p>

                    </div>


                </div>

            </div>




            <div className="vehicleBottomTaxi">


                <h2 className="titleVehicleTaxi">
                    Выберите тариф
                </h2>



                {items.map((i) => {

                    const totalPrice =
                        i.price * selectedLocation2?.distance;


                    return (

                        <label
                            className="carCardTaxi"
                            key={i.id}
                        >


                            <input
                                type="radio"
                                name="taxi-select"
                                className="taxi-checkbox"
                                onChange={() => setSelectedTarif(i)}
                            />


                            <span className="selectBadge">
                                ✓
                            </span>



                            <img
                                src={i.image}
                                className="carImgTaxi"
                                alt={i.title}
                            />



                            <div className="carInfoTaxi">

                                <h3>
                                    {i.title}
                                </h3>


                                <p>
                                    {i.description}
                                </p>


                            </div>




                            <h3 className="priceTaxi">

                                {totalPrice} сом

                            </h3>



                        </label>

                    );

                })}




                <div className="row text-center">

                    <div className="col-2">
                        Питомцам 🐱
                    </div>


                    <div className="col-2">
                        Доставка 🚚
                    </div>


                    <div className="col-2">
                        Тишина 🤫
                    </div>


                    <div className="col-2">
                        Карта 💳
                    </div>


                </div>





                <a href="/pay" className="ii1">

                    <button
                        className="bookTaxi"
                        onClick={SaveTarif}
                    >

                        <span>
                            PAY
                        </span>


                        <span>
                            {selectedTarif
                                ? `${selectedTarif.price * selectedLocation2?.distance} сом →`
                                : "Выберите тариф →"
                            }
                        </span>

                    </button>


                </a>



                <br />
                <br />

                <Bottomnav />


            </div>


        </div>
    );
}


export default Vehicle;