import { useEffect, useState } from "react";

{/* 2 страница */ }

function Pay() {




    useEffect(() => {
        const id = localStorage.getItem("id");

        if (!id) {
            window.location.href = "/";
        }
    }, []);

    function pay() {
         window.location.href = "/booking";
       
    }
       const selectedTarif = JSON.parse(
        localStorage.getItem("selectedTarif")
        
    );
   




    return (
        <div className="paymentPageTaxi">


            <div className="paymentHeaderTaxi">
                {/*onClick={() => setPage("vehicle")} */}
                <a href="/vehicle"><button className="closePaymentTaxi">
                    ←
                </button></a>

                <h2>
                    Способ оплаты
                </h2>

            </div>



            <h3 className="choosePaymentTaxi">
                Выберите способ оплаты
            </h3>




            <div className="paymentCardTaxi activePaymentTaxi">

                <div className="paymentLogoTaxi">
                    Be
                </div>


                <div className="paymentTextTaxi">

                    <h4>
                        BePay
                    </h4>

                    <p>
                        {/*  ${priceall}.00*/}
                    </p>

                </div>


                <div className="radioTaxi">
                    ✓
                </div>
                <div className="paymentMessageTaxi">
                    {/* {message} */}
                </div>

            </div><br /><br /><br />

            {/* onClick={btnpay} */}
            <button

                className="bookTaxi"
            >
                <span>
                    PAY
                </span>

                <span onClick={pay}>
                    <span>
                        {selectedTarif?.totalPrice} сом →
                    </span>
                </span>

            </button><br />
     





        </div>

    )
}
export default Pay;