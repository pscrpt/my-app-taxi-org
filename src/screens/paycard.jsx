import React from 'react';
import Bottomnav from '../components/bottomnav';

const Paycard = () => {
  return (
    <div className="paymentPageTaxi">


      <div className="paymentHeaderTaxi">
        <a className='ii1' href="/profile"><button className="paymentBackTaxi">
          <i className="fas fa-chevron-left"></i>
        </button></a>
        <h1>Оплата</h1>
      </div>

      <div className="cardManagementTaxi">
        <span className="cardManagementTitleTaxi">Онлайн оплата</span>
        <a className='ii1' href="/bank"><button className="addNewCardBtnTaxi">Добавить новую карту+</button></a>
      </div>

      <div className="cardsScrollContainerTaxi">
        <div className="cardsScrollTaxi">

          <div className="cardWrapperTaxi">
            <div className="creditCardTaxi orange">
              <div className="cardGradientTaxi orange">
                <div className="cardShape1"></div>
                <div className="cardShape2"></div>
                <div className="cardShape3"></div>
                <div className="cardShape4"></div>
                <div className="cardShape5"></div>
                
                <div className="cardNumberDisplayTaxi">
                  <span>5412</span>
                  <span>3632</span>
                  <span>7283</span>
                  <span>7284</span>
                </div>

                <div className="cardHolderDisplayTaxi">
                  <span className="cardLabelDisplayTaxi">Владелец карты</span>
                  <span className="cardNameDisplayTaxi">Sunie Pham</span>
                </div>

                <div className="cardExpiryDisplayTaxi">
                  <span className="cardLabelDisplayTaxi">ДЕЙСТВИТЕЛЬНО ДО</span>
                  <span className="cardDateDisplayTaxi">03/23</span>
                </div>

                <div className="cardLogoTaxi">
                  <i className="fas fa-credit-card"></i>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 - Blue */}
          <div className="cardWrapperTaxi">
            <div className="creditCardTaxi blue">
              <div className="cardGradientTaxi blue">
                <div className="cardMapOverlay"></div>
                
                <div className="cardNumberDisplayTaxi">
                  <span>4364</span>
                  <span>1345</span>
                  <span>8932</span>
                  <span>8378</span>
                </div>

                <div className="cardHolderDisplayTaxi">
                  <span className="cardLabelDisplayTaxi">Владелец карты</span>
                  <span className="cardNameDisplayTaxi">Sunie Pham</span>
                </div>

                <div className="cardExpiryDisplayTaxi">
                  <span className="cardLabelDisplayTaxi">ДЕЙСТВИТЕЛЬНО ДО</span>
                  <span className="cardDateDisplayTaxi">05/24</span>
                </div>

                <div className="cardMastercardLogoTaxi">
                  <div className="mastercardCircle red"></div>
                  <div className="mastercardCircle yellow"></div>
                  <div className="mastercardCircle orange"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3 - Teal */}
          <div className="cardWrapperTaxi">
            <div className="creditCardTaxi teal">
              <div className="cardGradientTaxi teal">
                <div className="cardShapeTeal1"></div>
                <div className="cardShapeTeal2"></div>
                
                <div className="cardNumberDisplayTaxi">
                  <span>4364</span>
                  <span>1345</span>
                  <span>8932</span>
                  <span>8378</span>
                </div>

                <div className="cardHolderDisplayTaxi">
                  <span className="cardLabelDisplayTaxi">Владелец карты</span>
                  <span className="cardNameDisplayTaxi">Sunie Pham</span>
                </div>

                <div className="cardExpiryDisplayTaxi">
                  <span className="cardLabelDisplayTaxi">ДЕЙСТВИТЕЛЬНО До</span>
                  <span className="cardDateDisplayTaxi">05/24</span>
                </div>

                <div className="cardTealLogoTaxi">
                  <i className="fas fa-credit-card"></i>
                </div>
              </div>
            </div>
          </div>

        </div>

      
      </div>

      <div className="orCheckoutTaxi">или проверьте с</div>

      <div className="paymentMethodsTaxi">
       

        <div className="paymentMethodItemTaxi">
          <div className="paymentIconTaxi visa">
            <span>VISA</span>
          </div>
        </div>


        
      </div>

<Bottomnav/>    </div>
  );
};

export default Paycard;