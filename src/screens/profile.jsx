
function Profile() {
    return (
        <div className="profilePageTaxi">

            {/* ===== HEADER ===== */}
            <div className="profileHeaderTaxi">
                <button className="profileBackTaxi">
                    <i className="fas fa-chevron-left"></i>
                </button>
                <h1>Profile</h1>
                <div className="spacer"></div>
                <button className="profileEditTaxi">
                    <i className="fas fa-pen"></i>
                </button>
            </div>

            {/* ===== PROFILE CARD ===== */}
            <div className="profileCardTaxi">
                <div className="profileAvatarTaxi">
                    <img
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt="Profile"
                    />
                    <div className="profileBadgeTaxi">
                        <i className="fas fa-check-circle"></i>
                    </div>
                </div>
                <h2 className="profileNameTaxi">Alex Johnson</h2>
                <p className="profileEmailTaxi">alex.johnson@email.com</p>
                <div className="profileRatingTaxi">
                    <span className="stars">★★★★★</span>
                    <span className="ratingCount">4.8</span>
                </div>
                <div className="profileStatsTaxi">
                    <div className="profileStatTaxi">
                        <span className="statNumber">47</span>
                        <span className="statLabel">Rides</span>
                    </div>
                    <div className="profileStatTaxi">
                        <span className="statNumber">32</span>
                        <span className="statLabel">Hours</span>
                    </div>
                    <div className="profileStatTaxi">
                        <span className="statNumber">98%</span>
                        <span className="statLabel">Rating</span>
                    </div>
                </div>
            </div>

            {/* ===== MENU ITEMS ===== */}
            <div className="profileMenuTaxi">

                <div className="menuSectionTaxi">
                    <h3 className="menuSectionTitleTaxi">Account</h3>

                    <div className="menuItemTaxi">
                        <div className="menuIconTaxi purple">
                            <i className="fas fa-user-circle"></i>
                        </div>
                        <div className="menuContentTaxi">
                            <span className="menuLabelTaxi">Personal Info</span>
                            <span className="menuDescTaxi">Name, email, phone</span>
                        </div>
                        <i className="fas fa-chevron-right menuArrowTaxi"></i>
                    </div>

                    <div className="menuItemTaxi">
                        <div className="menuIconTaxi blue">
                            <i className="fas fa-credit-card"></i>
                        </div>
                        <div className="menuContentTaxi">
                            <span className="menuLabelTaxi">Payment Methods</span>
                            <span className="menuDescTaxi">•••• 4242, Apple Pay</span>
                        </div>
                        <i className="fas fa-chevron-right menuArrowTaxi"></i>
                    </div>

                   <a href="driverhome"> <div className="menuItemTaxi">
                        <div className="menuIconTaxi green">
                            <i className="fas fa-history"></i>
                        </div>
                        <div className="menuContentTaxi">
                            <span className="menuLabelTaxi">DriverHome</span>
                            <span className="menuDescTaxi">Taxi</span>
                        </div>
                        <i className="fas fa-chevron-right menuArrowTaxi"></i>
                    </div></a>
                </div>

                <div className="menuSectionTaxi">
                    <h3 className="menuSectionTitleTaxi">Preferences</h3>




                    <div className="menuItemTaxi">
                        <div className="menuIconTaxi teal">
                            <i className="fas fa-language"></i>
                        </div>
                        <div className="menuContentTaxi">
                            <span className="menuLabelTaxi">Language</span>
                            <span className="menuDescTaxi">English</span>
                        </div>
                        <i className="fas fa-chevron-right menuArrowTaxi"></i>
                    </div>
                </div>

                <div className="menuSectionTaxi">
                    <h3 className="menuSectionTitleTaxi">Support</h3>

                    <div className="menuItemTaxi">
                        <div className="menuIconTaxi red">
                            <i className="fas fa-headset"></i>
                        </div>
                        <div className="menuContentTaxi">
                            <span className="menuLabelTaxi">Help Center</span>
                            <span className="menuDescTaxi">FAQs, support</span>
                        </div>
                        <i className="fas fa-chevron-right menuArrowTaxi"></i>
                    </div>


                </div>

                {/* ===== LOGOUT BUTTON ===== */}
                <button className="logoutBtnTaxi">
                    <i className="fas fa-sign-out-alt"></i>
                    <span>Log Out</span>
                </button>

            </div>

            <div className="nav">
                <a href="/page">  <div className="page">
                    <i class="fa-regular fa-house"></i>
                </div></a>
                <a href="/history"><div className="history">
                    <i className="fas fa-clock"></i>
                </div></a>
                <a href="/profile"> <div className="profile">
                    <i class="fa-solid fa-circle-user"></i>
                </div></a>
            </div>

        </div>
    );
};

export default Profile;