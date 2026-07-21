
function DriverHome()  {
  return (
    <div className="driverHomeTaxi">

      <div className="driverHeaderTaxi">
        <div className="driverHeaderLeft">
          <button className="driverMenuBtnTaxi">
            <i className="fas fa-bars"></i>
          </button>
          <h1>Driver</h1>
        </div>
        <div className="driverHeaderRight">
          <button className="driverNotifyBtnTaxi">
            <i className="fas fa-bell"></i>
            <span className="notifyBadgeTaxi">3</span>
          </button>
          <div className="driverAvatarSmallTaxi">
            <img src="https://randomuser.me/api/portraits/men/45.jpg" alt="Driver" />
          </div>
        </div>
      </div>

      <div className="driverStatusCardTaxi">
        <div className="driverStatusTop">
          <div className="driverStatusInfo">
            <span className="statusLabelTaxi">Status</span>
            <span className="statusOnlineTaxi">
              <span className="statusDotTaxi"></span>
              Online
            </span>
          </div>
          <div className="driverEarningsTaxi">
            <span className="earningsLabelTaxi">Today</span>
            <span className="earningsAmountTaxi">$142.50</span>
          </div>
        </div>
        <div className="driverStatusBottom">
          <button className="statusToggleBtnTaxi online">
            <i className="fas fa-power-off"></i>
            Go Offline
          </button>
          <div className="driverStatsMiniTaxi">
            <div>
              <span>4</span>
              <label>Rides</label>
            </div>
            <div>
              <span>2.5h</span>
              <label>Online</label>
            </div>
            <div>
              <span>4.9</span>
              <label>Rating</label>
            </div>
          </div>
        </div>
      </div>

 

      {/* ===== ACTIVE RIDES ===== */}
      <div className="driverRidesTaxi">
        <div className="ridesHeaderTaxi">
          <h3>Active Requests</h3>
          <span>View All</span>
        </div>

        {/* Ride Request 1 */}
        <div className="rideRequestTaxi">
          <div className="rideRequestLeft">
            <div className="riderAvatarTaxi">
              <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Rider" />
            </div>
            <div className="rideRequestInfo">
              <h4>Sarah Mitchell</h4>
              <p>
                <i className="fas fa-map-pin" style={{ color: '#8F00FF' }}></i>
                123 Main St
              </p>
              <p>
                <i className="fas fa-flag-checkered" style={{ color: '#F52D56' }}></i>
                Airport Terminal 1
              </p>
            </div>
          </div>
          <div className="rideRequestRight">
            <span className="rideDistanceTaxi">2.3 km</span>
            <span className="ridePriceTaxi">$12.50</span>
            <button className="acceptBtnTaxi">Accept</button>
          </div>
        </div>

        {/* Ride Request 2 */}
        <div className="rideRequestTaxi">
          <div className="rideRequestLeft">
            <div className="riderAvatarTaxi">
              <img src="https://randomuser.me/api/portraits/men/52.jpg" alt="Rider" />
            </div>
            <div className="rideRequestInfo">
              <h4>David Chen</h4>
              <p>
                <i className="fas fa-map-pin" style={{ color: '#8F00FF' }}></i>
                Central Park
              </p>
              <p>
                <i className="fas fa-flag-checkered" style={{ color: '#F52D56' }}></i>
                Downtown Mall
              </p>
            </div>
          </div>
          <div className="rideRequestRight">
            <span className="rideDistanceTaxi">4.7 km</span>
            <span className="ridePriceTaxi">$18.75</span>
            <button className="acceptBtnTaxi">Accept</button>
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