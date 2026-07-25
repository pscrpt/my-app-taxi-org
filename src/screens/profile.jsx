import { useEffect, useState } from "react";
import { users } from "../data/users";

function Profile() {


    useEffect(() => {
        const id = localStorage.getItem("id");

        if (!id) {
            window.location.href = "/";
        }
    }, []);

    const local = localStorage.getItem('id');
    const id = JSON.parse(local);
    const [user, setUser] = useState({});
    function GetUser() {
        const user = users.find((user) => user.id === id);
        if (user === undefined || user === null) {
            window.location.href = '/';
        }
        console.log(user);
        setUser(user);
    }
    useEffect(() => {
        GetUser();
    }, []);
    const LogOut = () => {
        localStorage.removeItem('id');
        window.location.href = '/';
    }



    return (
        <div className="profilePageTaxi">

            {/* ===== HEADER ===== */}
            <div className="profileHeaderTaxi">
                <button className="profileBackTaxi">
                    <i className="fas fa-chevron-left"></i>
                </button>
                <h1>Профиль</h1>
                <div className="spacer"></div>
                <button className="profileEditTaxi">
                    <i className="fas fa-pen"></i>
                </button>
            </div>

            {/* ===== PROFILE CARD ===== */}
            <div className="profileCardTaxi">
                <div className="profileAvatarTaxi">
                    <img src={user.avatar} alt={user.name} className="avatarImg" />
                    <div className="profileBadgeTaxi">
                        <i className="fas fa-check-circle"></i>
                    </div>
                </div>
                <h2 className="profileNameTaxi">{user.name}</h2>
                <p className="profileEmailTaxi">{user.email} </p>
                <div className="profileRatingTaxi">
                    <span className="stars">{user.stars}</span>
                    <span className="ratingCount">{user.ratingnumber} </span>
                </div>
                <div className="profileStatsTaxi">
                    <div className="profileStatTaxi">
                        <span className="statNumber">{user.ratingcount}</span>
                        <span className="statLabel">Поездок</span>
                    </div>
                    <div className="profileStatTaxi">
                        <span className="statNumber">{user.statoclock} </span>
                        <span className="statLabel">Часов</span>
                    </div>
                    <div className="profileStatTaxi">
                        <span className="statNumber">{user.ratingnumber}</span>
                        <span className="statLabel">Рейтинг</span>
                    </div>
                </div>
            </div>

            {/* ===== MENU ITEMS ===== */}
            <div className="profileMenuTaxi">

                <div className="menuSectionTaxi">
                    <h3 className="menuSectionTitleTaxi">Аккаунт</h3>

                    <div className="menuItemTaxi">
                        <div className="menuIconTaxi purple">
                            <i className="fas fa-user-circle"></i>
                        </div>
                        <div className="menuContentTaxi">
                            <span className="menuLabelTaxi">Личные данные</span>
                            <span className="menuDescTaxi">Имя, email, телефон</span>
                        </div>
                        <i className="fas fa-chevron-right menuArrowTaxi"></i>
                    </div>

                    <div className="menuItemTaxi">
                        <div className="menuIconTaxi blue">
                            <i className="fas fa-credit-card"></i>
                        </div>
                        <div className="menuContentTaxi">
                            <span className="menuLabelTaxi">Способы оплаты</span>
                            <span className="menuDescTaxi">•••• 4242, Apple Pay</span>
                        </div>
                        <i className="fas fa-chevron-right menuArrowTaxi"></i>
                    </div>

                
                </div>

                <div className="menuSectionTaxi">
                    <h3 className="menuSectionTitleTaxi">Настройки</h3>

                    <div className="menuItemTaxi">
                        <div className="menuIconTaxi teal">
                            <i className="fas fa-language"></i>
                        </div>
                        <div className="menuContentTaxi">
                            <span className="menuLabelTaxi">Язык</span>
                            <span className="menuDescTaxi">Русский</span>
                        </div>
                        <i className="fas fa-chevron-right menuArrowTaxi"></i>
                    </div>
                </div>

                <div className="menuSectionTaxi">
                    <h3 className="menuSectionTitleTaxi">Поддержка</h3>

                    <div className="menuItemTaxi">
                        <div className="menuIconTaxi red">
                            <i className="fas fa-headset"></i>
                        </div>
                        <div className="menuContentTaxi">
                            <span className="menuLabelTaxi">Центр помощи</span>
                            <span className="menuDescTaxi">Частые вопросы, служба поддержки</span>
                        </div>
                        <i className="fas fa-chevron-right menuArrowTaxi"></i>
                    </div>
                </div>

                {/* ===== LOGOUT BUTTON ===== */}
                <button onClick={LogOut} className="logoutBtnTaxi">
                    <i className="fas fa-sign-out-alt"></i>
                    <span>Выйти</span>
                </button>

            </div>

            <div className="nav">
                <a href="/page">  <div className="page">
                    <i className="fa-regular fa-house"></i>
                </div></a>
                <a href="/history"><div className="history">
                    <i className="fas fa-clock"></i>
                </div></a>
                <a href="/profile"> <div className="profile">
                    <i className="fa-solid fa-circle-user"></i>
                </div></a>
            </div>

        </div>
    );
};

export default Profile;