import { useEffect, useState } from "react";
import { drivers } from "../data/drivers";
function DriverHome()  {

  
    useEffect(() => {
      const id = localStorage.getItem("id");
  
      if (!id) {
        window.location.href = "/";
      }
    }, []);
  
    const local = localStorage.getItem('id');
    const id = JSON.parse(local);
    const [driver, setDriver] = useState({});
    function GetDriver() {
      const driver = drivers.find((driver) => driver.id === id);
      if (driver === undefined || driver === null) {
        window.location.href = '/';
      }
      console.log(driver);
      setDriver(driver);
    }
    useEffect(() => {
      GetDriver();
    }, []);
    
  return (
    <div className="driverHomeTaxi">

      <div className="driverHeaderTaxi">
        <div className="driverHeaderLeft">
          <button className="driverMenuBtnTaxi">
            <i className="fas fa-bars"></i>
          </button>
          <h1>Водитель</h1>
        </div>
        <div className="driverHeaderRight">
          <button className="driverNotifyBtnTaxi">
            <i className="fas fa-bell"></i>
            <span className="notifyBadgeTaxi">3</span>
          </button>
          <div className="driverAvatarSmallTaxi">
            <img src={driver.avatar} alt="Водитель" />
          </div>
        </div>
      </div>

      <div className="driverStatusCardTaxi">
        <div className="driverStatusTop">
          <div className="driverStatusInfo">
            <span className="statusLabelTaxi">Статус</span>
            <span className="statusOnlineTaxi">
              <span className="statusDotTaxi"></span>
              На линии
            </span>
          </div>
          <div className="driverEarningsTaxi">
            <span className="earningsLabelTaxi">Сегодня</span>
            <span className="earningsAmountTaxi">$142.50</span>
          </div>
        </div>
        <div className="driverStatusBottom">
          <button className="statusToggleBtnTaxi online">
            <i className="fas fa-power-off"></i>
            Уйти с линии
          </button>
          <div className="driverStatsMiniTaxi">
            <div>
              <span>4</span>
              <label>Поездки</label>
            </div>
            <div>
              <span>2.5 ч</span>
              <label>На линии</label>
            </div>
            <div>
              <span>4.9</span>
              <label>Рейтинг</label>
            </div>
          </div>
        </div>
      </div>

 

      {/* ===== ACTIVE RIDES ===== */}
      <div className="driverRidesTaxi">
        <div className="ridesHeaderTaxi">
          <h3>Активные запросы</h3>
          <span>Смотреть все</span>
        </div>

        {/* Ride Request 1 */}
        <div className="rideRequestTaxi">
          <div className="rideRequestLeft">
            <div className="riderAvatarTaxi">
              <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Пассажир" />
            </div>
            <div className="rideRequestInfo">
              <h4>Сара Митчелл</h4>
              <p>
                <i className="fas fa-map-pin" style={{ color: '#8F00FF' }}></i>
                ул. Главная, 123
              </p>
              <p>
                <i className="fas fa-flag-checkered" style={{ color: '#F52D56' }}></i>
                Аэропорт, Терминал 1
              </p>
            </div>
          </div>
          <div className="rideRequestRight">
            <span className="rideDistanceTaxi">2.3 км</span>
            <span className="ridePriceTaxi">$12.50</span>
            <button className="acceptBtnTaxi">Принять</button>
          </div>
        </div>

        {/* Ride Request 2 */}
        <div className="rideRequestTaxi">
          <div className="rideRequestLeft">
            <div className="riderAvatarTaxi">
              <img src="https://randomuser.me/api/portraits/men/52.jpg" alt="Пассажир" />
            </div>
            <div className="rideRequestInfo">
              <h4>Дэвид Чен</h4>
              <p>
                <i className="fas fa-map-pin" style={{ color: '#8F00FF' }}></i>
                Центральный парк
              </p>
              <p>
                <i className="fas fa-flag-checkered" style={{ color: '#F52D56' }}></i>
                Торговый центр
              </p>
            </div>
          </div>
          <div className="rideRequestRight">
            <span className="rideDistanceTaxi">4.7 км</span>
            <span className="ridePriceTaxi">$18.75</span>
            <button className="acceptBtnTaxi">Принять</button>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM NAV ===== */}
      <div className="navDriver">
        <a href="/driverhome"><div><i className="fas fa-home"></i></div></a>
        <a href="/driverride"><div><i className="fas fa-route"></i></div></a> 
        <a href="/driverprofile"><div><i className="fas fa-user"></i></div></a>
      </div>

    </div>
  );
};

export default DriverHome;