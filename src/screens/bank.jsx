import React, { useState } from 'react';
import Bottomnav from '../components/bottomnav';

const Bank = () => {


  return (
    <div className="addCardPageTaxi">


      <div className="addCardHeaderTaxi">
        <a className='ii1' href="/paycard"> <button className="addCardBackTaxi">
          <i className="fas fa-chevron-left"></i>
        </button></a>
        <h1>Добавить новую карту</h1>
        <div className="spacer"></div>
      </div>

      <div className="creditCardTaxi">
        <div className="cardGradientTaxi">
          <div className="cardShape1"></div>
          <div className="cardShape2"></div>
          <div className="cardShape3"></div>
          <div className="cardShape4"></div>
          <div className="cardShape5"></div>

          <div className="cardNumberDisplayTaxi">
            <span>****</span>
            <span>****</span>
            <span>****</span>
            <span>****</span>
          </div>

          <div className="cardHolderDisplayTaxi">
            <span className="cardLabelDisplayTaxi">
              ИМЯ ВЛАДЕЛЬЦА КАРТЫ</span>
            <span className="cardNameDisplayTaxi">NAME</span>
          </div>

          <div className="cardExpiryDisplayTaxi">
            <span className="cardLabelDisplayTaxi">ДЕЙСТВИТЕЛЬНО ДО</span>
            <span className="cardDateDisplayTaxi">MM/YY</span>
          </div>

          <div className="cardLogoTaxi">
            <i className="fas fa-credit-card"></i>
          </div>
        </div>
      </div>

      <div className="cardFormTaxi">

        <div className="formGroupTaxi">
          <label className="formLabelTaxi">Владелец карты</label>
          <div className="formInputTaxi">
            <input
              type="text"
              placeholder="Sunie Pham"
            />
          </div>
        </div>

        <div className="formGroupTaxi">
          <label className="formLabelTaxi">Номер карты</label>
          <div className="formInputTaxi">
            <input
              type="text"
              placeholder="5412 3632 7283 7284"
            />
          </div>
        </div>

        <div className="formRowTaxi">
          <div className="formGroupTaxi half">
            <label className="formLabelTaxi">Expires</label>
            <div className="formInputTaxi">
              <input
                type="text"
                placeholder="03/23"
              />
            </div>
          </div>
          <div className="formGroupTaxi half">
            <label className="formLabelTaxi">CVV</label>
            <div className="formInputTaxi">
              <input
                type="password"
                placeholder="999"
                maxLength="3"
              />
            </div>
          </div>
        </div>

      </div>

      <button className="addCardBtnTaxi">
        Добавить
      </button>
      <Bottomnav />

    </div>
  );
};

export default Bank;