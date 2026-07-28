import { useEffect, useState } from "react";
import { drivers } from "../data/drivers";
function Logindriver() {


    const [activeTab, setActiveTab] = useState("menu1");



    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

  function SignIn2() {
    const driver = drivers.find((u) => u.email === email);

    if (!driver) {
        setErrorMessage('Пользователь с таким Email не найден');
        return; 
    } 
    
    if (driver.password !== password) {
        setErrorMessage('Неверный пароль');
        return;
    }

    console.log(driver);
    localStorage.setItem('id', JSON.stringify(driver.id));
    window.location.href = '/driverprofile';
}




    useEffect(() => {
        if (errorMessage) {
            const timer = setTimeout(() => {
                setErrorMessage('');
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [errorMessage]);


    useEffect(() => {
        const local = localStorage.getItem("id");

        if (!local) return;

        const id = JSON.parse(local);

        const driver = drivers.find((driver) => driver.id === id);

        if (driver) {
            window.location.href = "/driverprofile";
        }
    }, []);


    return (
        <div className="body1">
            <a href="/"> <button
                className="backTaxi"

            >
                ←
            </button></a>


            <div className="historyPageTaxi1">

                <div className="logoTaxi">
                    <img src="https://thumbs.dreamstime.com/b/%D1%82%D0%B0%D0%BA%D1%81%D0%BE%D0%BC%D0%BE%D1%82%D0%BE%D1%80-%D0%BB%D0%BE%D0%B3%D0%BE%D1%81%D0%B0-12427092.jpg" alt="" />
                </div>

                <div className="textBoxTaxi">
                    <big className="titleTaxi">
                        Водитель
                    </big>


                </div>
                <div className="loginFormTaxi">
                    <input className="input-l" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
                    {errorMessage && (
                        <div className="textBoxTaxi">
                            <b className="text-dange1r">
                                <big>{errorMessage}</big>
                            </b>
                        </div>
                    )}
                    <input className="input-l" type="password" onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
                    <button onClick={SignIn2} className="BtnTaxi">
                        <span>
                            Войти с помощью ввода</span>
                    </button>
                </div><br />

                <a href="/page">
                    <button className="googleBtnTaxi" >
                        <div className="googleIconTaxi">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/3840px-Google_%22G%22_logo.svg.png" alt="" />
                        </div>

                        <span>
                            Войти с помощью ввода Google</span>
                    </button></a>

                <a href="/page">
                    <button className="appleBtnTaxi" >
                        <div className="appleIconTaxi">
                            <img src="https://www.freepnglogos.com/uploads/apple-logo-png/apple-logo-png-dallas-shootings-don-add-are-speech-zones-used-4.png" alt="" />
                        </div>

                        <span>
                            Войти с помощью ввода Apple</span>
                    </button>
                </a>


            </div>











        </div>
    );
}

export default Logindriver;