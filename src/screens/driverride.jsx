

function DriverRide() {
    return (
        <div className="driverRidePageTaxi">

            {/* ===== MAP ===== */}
            <div className="driverRideMapTaxi">
                <div className="mapOverlayTaxi"></div>

                {/* Back Button */}
                <button className="driverRideBackTaxi">
                    <i className="fas fa-chevron-left"></i>
                </button>

                {/* Map Pins */}
                <div className="mapPinStartTaxi">
                    <i className="fas fa-map-pin" style={{ color: '#8F00FF', fontSize: 32 }}></i>
                </div>
                <div className="mapPinEndTaxi">
                    <i className="fas fa-flag-checkered" style={{ color: '#F52D56', fontSize: 32 }}></i>
                </div>

                {/* Route Line */}
                <div className="mapRouteLineTaxi"></div>

                {/* GPS Button */}
                <button className="mapGpsTaxi">
                    <i className="fas fa-location-arrow"></i>
                </button>
            </div>

            {/* ===== BOTTOM SHEET ===== */}
            <div className="driverRideBottomTaxi">

                {/* Rider Info */}
                <div className="riderInfoCardTaxi">
                    <div className="riderInfoLeft">
                        <div className="riderAvatarBigTaxi">
                            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Rider" />
                            <span className="riderOnlineDotTaxi"></span>
                        </div>
                        <div className="riderInfoDetailsTaxi">
                            <h3>Sarah Mitchell</h3>
                            <p>
                                <i className="fas fa-star" style={{ color: '#FFB800' }}></i>
                                4.9 • 23 rides
                            </p>
                        </div>
                    </div>
                    <button className="callRiderBtnTaxi">
                        <i className="fas fa-phone"></i>
                    </button>
                </div>

                {/* Trip Details */}
                <div className="tripDetailsTaxi">
                    <div className="tripLocationTaxi">
                        <div className="tripLocationItemTaxi">
                            <span className="tripDot purple"></span>
                            <div>
                                <span className="tripLabelTaxi">Pickup</span>
                                <p className="tripAddressTaxi">123 Main Street, Apt 4B</p>
                            </div>
                        </div>
                        <div className="tripLineTaxi"></div>
                        <div className="tripLocationItemTaxi">
                            <span className="tripDot red"></span>
                            <div>
                                <span className="tripLabelTaxi">Dropoff</span>
                                <p className="tripAddressTaxi">Airport Terminal 1, Gate 3</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trip Stats */}
                <div className="tripStatsTaxi">
                    <div className="tripStatTaxi">
                        <i className="fas fa-road"></i>
                        <span>2.3 km</span>
                    </div>
                    <div className="tripStatTaxi">
                        <i className="fas fa-clock"></i>
                        <span>12 min</span>
                    </div>
                    <div className="tripStatTaxi">
                        <i className="fas fa-tag"></i>
                        <span>$12.50</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="tripActionsTaxi">
                    <button className="tripActionBtnTaxi secondary">
                        <i className="fas fa-comment"></i>
                        Message
                    </button>
                    <button className="tripActionBtnTaxi primary">
                        <i className="fas fa-flag-checkered"></i>
                        Start Ride
                    </button>
                    <button className="tripActionBtnTaxi danger">
                        <i className="fas fa-times"></i>
                        Cancel
                    </button>
                </div>
  <div className="navDriver">
                <a href="/driverhome"><div><i className="fas fa-home"></i></div></a>
                <a href="/driverride"><div><i className="fas fa-route"></i></div></a>
                <a href="/driverprofile"><div><i className="fas fa-user"></i></div></a>
            </div>
            </div>
          
        </div>
    );
};

export default DriverRide; 