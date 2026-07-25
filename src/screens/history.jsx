import { useEffect, useState } from "react";
function History() {


    useEffect(() => {
        const id = localStorage.getItem("id");

        if (!id) {
            window.location.href = "/";
        }
    }, []);
  return (
    <div className="historyPageTaxi">

      {/* ===== HEADER ===== */}
      <div className="historyHeaderTaxi">
        <button className="historyBackTaxi">
          <i className="fas fa-chevron-left"></i>
        </button>
        <h1>История</h1>
        <div className="spacer"></div>
        <button className="filterIconTaxi">
          <i className="fas fa-sliders-h"></i>
        </button>
      </div>

      

      {/* ===== HISTORY LIST ===== */}
      <div className="historyListTaxi">

        {/* CARD 1 - COMPLETED */}
        <div className="historyCardTaxi">
          <div className="cardHeadTaxi">
            <span className="dateTaxi">
              <i className="far fa-calendar-alt"></i> 18 июл 2026 • 14:30
            </span>
            <span className="statusTaxi completed">
              <i className="fas fa-check-circle"></i> Завершено
            </span>
          </div>
          <div className="cardRouteTaxi">
            <div className="routeItemTaxi">
              <span className="dot purple"></span>
              <span className="routeText">Центральный вокзал</span>
            </div>
            <div className="routeLineTaxi"></div>
            <div className="routeItemTaxi">
              <span className="dot red"></span>
              <span className="routeText">Аэропорт, Терминал 3</span>
            </div>
          </div>
          <div className="cardFooterTaxi">
            <div className="footerLeftTaxi">
              <span className="priceTagTaxi">$24.50</span>
              <span className="durationTagTaxi">
                <i className="far fa-clock"></i> 25 мин
              </span>
            </div>
            <div className="paymentMethodTaxi">
              <i className="fas fa-credit-card"></i> •••• 4242
            </div>
          </div>
          <div className="ratingRowTaxi">
            <span className="ratingLabel">Оценка:</span>
            <span className="stars">★★★★★</span>
          </div>
        </div>

      

      </div>

      {/* ===== BOTTOM NAVIGATION ===== */}
      <div className="nav">
        <a href="/page">
          <div className="page">
            <i className="fa-regular fa-house"></i>
          </div>
        </a>
        <a href="/history">
          <div className="history">
            <i className="fas fa-clock"></i>
          </div>
        </a>
        <a href="/profile">
          <div className="profile">
            <i className="fa-solid fa-circle-user"></i>
          </div>
        </a>
      </div>

    </div>
  );
};

export default History;