import { useEffect, useState } from "react";





function Booking() {


    useEffect(() => {
        const id = localStorage.getItem("id");

        if (!id) {
            window.location.href = "/";
        }
    }, []);


    const selectedTarif = JSON.parse(
        localStorage.getItem("selectedTarif")

    );




    return (

        <div className="bookingTaxi">

            <div className="bookingMapTaxi">
                {/*onClick={() => setPage("pay")}*/}
                <a href="/pay" className='ii1'>
                    <div className="languageHeaderTaxi">
                        <button className="languageBackTaxi">
                            <i className="fas fa-chevron-left"></i>
                        </button>

                        <div className="spacer"></div>
                        <button className="languageApplyBtnTaxi">
                            <i className="fas fa-check"></i>
                        </button>
                    </div></a>




                <div className="pinStartTaxi">
                    🟣
                </div>

                <div className="pinEndTaxi">
                    <svg width="19" height="24" viewBox="0 0 19 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.227 24.0005C8.276 24.0005 3.758 18.4155 2.651 16.6185C1 13.9325 0 12.3105 0 9.2275C0 6.78021 0.97218 4.43316 2.70267 2.70267C4.43316 0.97218 6.78021 0 9.2275 0C11.6748 0 14.0218 0.97218 15.7523 2.70267C17.4828 4.43316 18.455 6.78021 18.455 9.2275C18.455 12.1865 17.469 13.7845 15.836 16.4335L15.723 16.6175C14.582 18.4665 10.16 24.0005 9.227 24.0005ZM9.227 4.6145C8.31444 4.6145 7.42237 4.88511 6.6636 5.3921C5.90483 5.89909 5.31344 6.6197 4.96422 7.4628C4.615 8.3059 4.52362 9.23362 4.70166 10.1286C4.87969 11.0237 5.31913 11.8458 5.96441 12.4911C6.60969 13.1364 7.43182 13.5758 8.32685 13.7538C9.22188 13.9319 10.1496 13.8405 10.9927 13.4913C11.8358 13.1421 12.5564 12.5507 13.0634 11.7919C13.5704 11.0331 13.841 10.1411 13.841 9.2285C13.8397 8.0052 13.3531 6.83238 12.4881 5.96737C11.6231 5.10237 10.4503 4.61582 9.227 4.6145Z" fill="#F52D56" />
                    </svg>

                </div>


                <div className="routeLineMapTaxi" ></div>

            </div>



            <div className="bookingBottomTaxi">


                <div className="driverTaxi">

                    <img
                        src="https://img.magnific.com/premium-vector/russia-background-with-color-gradient_687236-171.jpg"
                        className="driverImgTaxi"
                    />

                    <div>
                        <h3>Максат</h3>

                        <p>
                            ⭐ 4.9
                        </p>
                    </div>


                    <button className="callTaxi">
                        📞
                    </button>

                </div>




                <div className="placeTaxi">


                    <div className="placeItemTaxi">

                        <div className="circlePurpleTaxi">

                        </div>


                        <div>
                            <p>Пункт получения
                            </p>
                            <h4>{/*{result1}*/}</h4>
                        </div>

                    </div>



                    <div className="dashTaxi"></div>



                    <div className="placeItemTaxi">


                        <svg width="19" height="24" viewBox="0 0 19 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9.227 24.0005C8.276 24.0005 3.758 18.4155 2.651 16.6185C1 13.9325 0 12.3105 0 9.2275C0 6.78021 0.97218 4.43316 2.70267 2.70267C4.43316 0.97218 6.78021 0 9.2275 0C11.6748 0 14.0218 0.97218 15.7523 2.70267C17.4828 4.43316 18.455 6.78021 18.455 9.2275C18.455 12.1865 17.469 13.7845 15.836 16.4335L15.723 16.6175C14.582 18.4665 10.16 24.0005 9.227 24.0005ZM9.227 4.6145C8.31444 4.6145 7.42237 4.88511 6.6636 5.3921C5.90483 5.89909 5.31344 6.6197 4.96422 7.4628C4.615 8.3059 4.52362 9.23362 4.70166 10.1286C4.87969 11.0237 5.31913 11.8458 5.96441 12.4911C6.60969 13.1364 7.43182 13.5758 8.32685 13.7538C9.22188 13.9319 10.1496 13.8405 10.9927 13.4913C11.8358 13.1421 12.5564 12.5507 13.0634 11.7919C13.5704 11.0331 13.841 10.1411 13.841 9.2285C13.8397 8.0052 13.3531 6.83238 12.4881 5.96737C11.6231 5.10237 10.4503 4.61582 9.227 4.6145Z" fill="#F52D56" />
                        </svg>



                        <div>
                            <p>Место назначения</p>
                            <h4>{/*{result2}*/}</h4>
                        </div>


                    </div>


                </div>




                <div className="tripTaxi">

                        <div>
                            <p>Машина</p>
                            <h4> {selectedTarif?.title}</h4>
                        </div>



                    <div>
                        <p>Время</p>
                        <h4>15 min</h4>
                    </div>


                    <div>
                        <p>Цена</p>
                        <h4>{selectedTarif?.totalPrice}.00 →</h4>
                    </div>



                </div>




                <button className="cancelTaxi">

                    <span className="plusCancelTaxi">
                        +
                    </span>

                    Отменить заказ

                </button>



            </div>


        </div>
    )
}
export default Booking;