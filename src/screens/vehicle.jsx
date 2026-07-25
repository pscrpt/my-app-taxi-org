import { useEffect, useState } from "react";
{/* 2 страница */ }

function Vehicle() {



    useEffect(() => {
        const id = localStorage.getItem("id");

        if (!id) {
            window.location.href = "/";
        }
    }, []);




    return (
        <div className="vehicleTaxi">

            <div className="mapTopTaxi">

                <a href="/page"> <button
                    className="backTaxi"

                >
                    ←
                </button></a>

                <div className="routeTaxi">
                    <div className="routeItemTaxi">
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M14 28C21.732 28 28 21.732 28 14C28 6.26801 21.732 0 14 0C6.26801 0 0 6.26801 0 14C0 21.732 6.26801 28 14 28Z" fill="white" />
                            <path d="M14 24C19.5228 24 24 19.5228 24 14C24 8.47715 19.5228 4 14 4C8.47715 4 4 8.47715 4 14C4 19.5228 8.47715 24 14 24Z" stroke="#8F00FF" stroke-width="8" />
                        </svg>

                        <p>{/* {result1}*/}</p>
                    </div>

                    <div className="routeLineTaxi"></div>

                    <div className="routeItemTaxi">
                        <svg width="22" height="28" viewBox="0 0 22 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10.765 28C9.655 28 4.384 21.484 3.093 19.387C1.164 16.254 0 14.362 0 10.765C0 7.90994 1.13417 5.17182 3.153 3.153C5.17182 1.13417 7.90994 0 10.765 0C13.6201 0 16.3582 1.13417 18.377 3.153C20.3958 5.17182 21.53 7.90994 21.53 10.765C21.53 14.217 20.38 16.082 18.474 19.172L18.342 19.387C17.012 21.543 11.853 28 10.765 28ZM10.765 5.383C9.70034 5.383 8.6596 5.69871 7.77437 6.2902C6.88914 6.88169 6.19918 7.7224 5.79176 8.70601C5.38433 9.68963 5.27773 10.772 5.48543 11.8162C5.69314 12.8604 6.20582 13.8195 6.95864 14.5724C7.71147 15.3252 8.67063 15.8379 9.71483 16.0456C10.759 16.2533 11.8414 16.1467 12.825 15.7392C13.8086 15.3318 14.6493 14.6419 15.2408 13.7566C15.8323 12.8714 16.148 11.8307 16.148 10.766C16.1464 9.33883 15.5788 7.97056 14.5696 6.9614C13.5604 5.95223 12.1922 5.38459 10.765 5.383Z" fill="#F52D56" />
                        </svg>
                        <p>{/*{result2}  */}</p>
                    </div>
                    Цена:  {/*{result3}  */}сом

                    <big>Общая Сумма: {/* {totalPrice}*/}</big>
                </div>

            </div>

            <div className="vehicleBottomTaxi">

                <h2 className="titleVehicleTaxi">
                    Выберите тариф
                </h2>

                <div
                    className="carCardTaxi"


                >

                    <img
                        src="https://manuals.plus/wp-content/uploads/2022/05/2022-Toyota-Camry-Hybrid-feature.webp"
                        className="carImgTaxi"
                        alt=""
                    />

                    <div className="carInfoTaxi">
                        <h3>Toyota Camry</h3>
                        <p>4 Person</p>
                    </div>

                    <h3 className="priceTaxi">
                        $7
                    </h3>

                </div>



                <div
                    className="carCardTaxi"


                >

                    <img
                        src="https://delivery.lcom.assetscs.lexus.com/adobe/assets/urn:aaid:aem:191b26ad-cbef-4100-bfb5-af075a81b08c/as/Lexus-LXH-smart-section-750x471-LEX-LXH-MY25-1171.02.png?width=750&length=471"
                        className="carImgTaxi"
                        alt=""
                    />

                    <div className="carInfoTaxi">
                        <h3>Lexus R700</h3>
                        <p>2-3 Person</p>
                    </div>

                    <h3 className="priceTaxi">
                        $9
                    </h3>

                </div>



                <div
                    className="carCardTaxi"


                >

                    <img
                        src="https://autogener.ru/img/cars_im/mercedes-benz/c-class/w202-1993-2001.png"
                        className="carImgTaxi"
                        alt=""
                    />

                    <div className="carInfoTaxi">
                        <h3>Mercedes W90</h3>
                        <p>4 Person</p>
                    </div>

                    <h3 className="priceTaxi">
                        $12
                    </h3>

                </div>

                <div className="paymentTaxi">

                    <button className="paymentBtnTaxi">
                        Способ оплаты
                    </button>



                </div>
                <a href="/pay">
                    {/*onClick={() => setPage("pay")}*/}
                    <button className="bookTaxi">
                        <span>

                            {/*  {car.name} */}
                        </span>

                        <span>
                            {/* ${car.price} */}.00 →

                        </span>
                    </button>
                </a><br /><br />
                <div className="nav">
                    <a href="/page">  <div className="page">
                        <i class="fa-regular fa-house"></i>
                    </div></a>
                    <a href="/history"><div className="history">
                        <i className="fas fa-clock"></i>
                    </div></a>
                    <a href="/profile"> <div className="profile">
                        <i class="fa-solid fa-circle-user"></i>
                    </div></a>
                </div>
            </div>

        </div>

    )
}
export default Vehicle;