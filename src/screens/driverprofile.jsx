import { useEffect, useState } from "react";
import { drivers } from "../data/drivers";
function DriverProfile() {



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
  const LogOut = () => {
    localStorage.removeItem('id');
    window.location.href = '/';
  }
  return (
    <div className="driverProfileTaxi">

      <div className="driverProfileHeaderTaxi">
        <button className="driverProfileBackTaxi">
          <i className="fas fa-chevron-left"></i>
        </button>
        <h1>Мой профиль</h1>
        <div className="spacer"></div>
        <button className="driverProfileSettingsTaxi">
          <i className="fas fa-cog"></i>
        </button>
      </div>

      <div className="driverProfileCardTaxi">
        <div className="driverProfileAvatarTaxi">
          <img src={driver.avatar} alt="Водитель" />
          <div className="driverProfileStatusTaxi online">
            <span className="statusDot"></span> На линии
          </div>
        </div>
        <h2 className="driverProfileNameTaxi">{driver.name}</h2>
        <h4 className="driverProfileNameTaxi">{driver.email}</h4>
        <p className="driverProfileCarTaxi">
          <i className="fas fa-car"></i> {driver.car} {driver.carnumber} {driver.color}
        </p>

        <div className="driverProfileRatingTaxi">
          <span className="stars">{driver.stars}</span>
          <span className="ratingNumber">{driver.ratingnumber}</span>
          <span className="ratingCount">{driver.ratingcount}</span>
        </div>
      </div>

      {/* ===== STATS GRID ===== */}
      <div className="driverStatsGridTaxi">
        <div className="driverStatCardTaxi">
          <i className="fas fa-calendar-check" style={{ color: '#8F00FF' }}></i>
          <span className="statValue">{driver.ratingcount}</span>
          <span className="statLabel">Всего поездок</span>
        </div>
        <div className="driverStatCardTaxi">
          <i className="fas fa-clock" style={{ color: '#2196F3' }}></i>
          <span className="statValue">{driver.statoclock}</span>
          <span className="statLabel">Часов на линии</span>
        </div>
        <div className="driverStatCardTaxi">
          <i className="fas fa-dollar-sign" style={{ color: '#4CAF50' }}></i>
          <span className="statValue">{driver.earned} </span>
          <span className="statLabel">Заработано</span>
        </div>
        <div className="driverStatCardTaxi">
          <i className="fas fa-star" style={{ color: '#FFB800' }}></i>
          <span className="statValue">{driver.ratingnumber}</span>
          <span className="statLabel">Рейтинг</span>
        </div>
      </div>

      {/* ===== MENU ===== */}
      <div className="driverMenuTaxi">

        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi purple">
            <i className="fas fa-credit-card"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">Способы оплаты</span>
            <span className="driverMenuDescTaxi">Банковский счет, история выплат</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi blue">
            <i className="fas fa-car-side"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">Данные автомобиля</span>
            <span className="driverMenuDescTaxi">Toyota Camry 2020</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi green">
            <i className="fas fa-history"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">История поездок</span>
            <span className="driverMenuDescTaxi">Просмотр всех выполненных заказов</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi orange">
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">Аналитика</span>
            <span className="driverMenuDescTaxi">Эффективность, динамика доходов</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi pink">
            <i className="fas fa-headset"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">Поддержка</span>
            <span className="driverMenuDescTaxi">Центр помощи, частые вопросы</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi gray">
            <i className="fas fa-info-circle"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">О приложении</span>
            <span className="driverMenuDescTaxi">Такси</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <button onClick={LogOut} className="driverLogoutBtnTaxi">
          <i className="fas fa-sign-out-alt"></i>
          <span>Выйти</span>
        </button>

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

export default DriverProfile;