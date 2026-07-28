import { useEffect, useState } from "react";
import { users } from "../data/users";

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');


    useEffect(() => {
        if (errorMessage) {
            const timer = setTimeout(() => {
                setErrorMessage('');
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [errorMessage]);
    function SignIn() {
        const user = users.find((u) => u.email === email);


        if (!user) {
            setErrorMessage('Пользователь с таким Email не найден');
        } else if (user.password !== password) {
            setErrorMessage('Неверный пароль');
        } else {
            setErrorMessage('');
            localStorage.setItem('id', JSON.stringify(user.id));
            window.location.href = '/profile';
        }
    }

    useEffect(() => {
        const local = localStorage.getItem('id');
        if (local) {
            const id = JSON.parse(local);
            const user = users.find((user) => user.id === id);
            if (user != undefined && user != null) {
                window.location.href = '/profile';
            }
        }
    }, []);

    return (
        <div className="body1">
            <div className="historyPageTaxi1">
                <div className="logoTaxi">
                    <img src="https://thumbs.dreamstime.com/b/%D1%82%D0%B0%D0%BA%D1%81%D0%BE%D0%BC%D0%BE%D1%82%D0%BE%D1%80-%D0%BB%D0%BE%D0%B3%D0%BE%D1%81%D0%B0-12427092.jpg" alt="" />
                </div>

                <div className="textBoxTaxi">
                    <big className="titleTaxi">Пассажир</big>
                </div>
                <br />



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
                    <button onClick={SignIn} className="BtnTaxi">
                        <span>Войти с помощью ввода</span>
                    </button>
                </div>
                <br />

                <a href="/page">
                    <button className="googleBtnTaxi" >
                        <div className="googleIconTaxi">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/3840px-Google_%22G%22_logo.svg.png" alt="" />
                        </div>
                        <span>Войти с помощью Google</span>
                    </button>
                </a>

                <a href="/page">
                    <button className="appleBtnTaxi" >
                        <div className="appleIconTaxi">
                            <img src="https://www.freepnglogos.com/uploads/apple-logo-png/apple-logo-png-dallas-shootings-don-add-are-speech-zones-used-4.png" alt="" />
                        </div>
                        <span>Войти с помощью ввода Apple</span>
                    </button>
                </a>

                <a href="logindriver" className="ii1">
                    <div className="menuItemTaxi ii1">
                        <div className="menuIconTaxi green">
                            <i className="fa-solid fa-taxi"></i>
                        </div>
                        <div className="menuContentTaxi ">
                            <span className="menuLabelTaxi ii1"><b className="ii1">Страница водителя</b></span>
                        </div>
                        <i className="fas fa-chevron-right menuArrowTaxi ii1"></i>
                    </div>
                </a>
            </div>
        </div>
    );
}

export default Login;
