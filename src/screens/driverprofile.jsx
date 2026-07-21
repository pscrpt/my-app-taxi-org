
function DriverProfile() {
  return (
    <div className="driverProfileTaxi">

      <div className="driverProfileHeaderTaxi">
        <button className="driverProfileBackTaxi">
          <i className="fas fa-chevron-left"></i>
        </button>
        <h1>My Profile</h1>
        <div className="spacer"></div>
        <button className="driverProfileSettingsTaxi">
          <i className="fas fa-cog"></i>
        </button>
      </div>

      <div className="driverProfileCardTaxi">
        <div className="driverProfileAvatarTaxi">
          <img src="https://randomuser.me/api/portraits/men/45.jpg" alt="Driver" />
          <div className="driverProfileStatusTaxi online">
            <span className="statusDot"></span> Online
          </div>
        </div>
        <h2 className="driverProfileNameTaxi">Michael Rodriguez</h2>
        <p className="driverProfileCarTaxi">
          <i className="fas fa-car"></i> Toyota Camry • ABC-1234
        </p>
        <div className="driverProfileRatingTaxi">
          <span className="stars">★★★★★</span>
          <span className="ratingNumber">4.9</span>
          <span className="ratingCount">(128 rides)</span>
        </div>
      </div>

      {/* ===== STATS GRID ===== */}
      <div className="driverStatsGridTaxi">
        <div className="driverStatCardTaxi">
          <i className="fas fa-calendar-check" style={{ color: '#8F00FF' }}></i>
          <span className="statValue">47</span>
          <span className="statLabel">Total Rides</span>
        </div>
        <div className="driverStatCardTaxi">
          <i className="fas fa-clock" style={{ color: '#2196F3' }}></i>
          <span className="statValue">132h</span>
          <span className="statLabel">Hours Online</span>
        </div>
        <div className="driverStatCardTaxi">
          <i className="fas fa-dollar-sign" style={{ color: '#4CAF50' }}></i>
          <span className="statValue">$2,840</span>
          <span className="statLabel">Total Earned</span>
        </div>
        <div className="driverStatCardTaxi">
          <i className="fas fa-star" style={{ color: '#FFB800' }}></i>
          <span className="statValue">4.9</span>
          <span className="statLabel">Rating</span>
        </div>
      </div>

      {/* ===== MENU ===== */}
      <div className="driverMenuTaxi">
        
        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi purple">
            <i className="fas fa-credit-card"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">Payment Settings</span>
            <span className="driverMenuDescTaxi">Bank account, payout history</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi blue">
            <i className="fas fa-car-side"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">Vehicle Details</span>
            <span className="driverMenuDescTaxi">Toyota Camry 2020</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi green">
            <i className="fas fa-history"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">Ride History</span>
            <span className="driverMenuDescTaxi">View all completed rides</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi orange">
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">Analytics</span>
            <span className="driverMenuDescTaxi">Performance, earnings trends</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi pink">
            <i className="fas fa-headset"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">Support</span>
            <span className="driverMenuDescTaxi">Help center, FAQs</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <div className="driverMenuItemTaxi">
          <div className="driverMenuIconTaxi gray">
            <i className="fas fa-info-circle"></i>
          </div>
          <div className="driverMenuContentTaxi">
            <span className="driverMenuLabelTaxi">About</span>
            <span className="driverMenuDescTaxi">Version 2.4.1</span>
          </div>
          <i className="fas fa-chevron-right menuArrowTaxi"></i>
        </div>

        <button className="driverLogoutBtnTaxi">
          <i className="fas fa-sign-out-alt"></i>
          <span>Log Out</span>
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