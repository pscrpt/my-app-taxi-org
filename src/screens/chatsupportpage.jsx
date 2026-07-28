import React from 'react';

const ChatSupportPage = () => {
  return (
    <div className="chatSupportPageTaxi">

    
      <div className="chatHeaderTaxi">
       <a className='ii1' href="/profile"> <button className="chatBackTaxi">
          <i className="fas fa-chevron-left"></i>
        </button></a>
        
        <div className="chatUserInfoTaxi">
          <div className="chatAvatarTaxi">
            <i className="fas fa-user"></i>
          </div>
          <div className="chatUserTextTaxi">
            <span className="chatUserNameTaxi">Админ</span>
            <span className="chatUserStatusTaxi">Онлайн</span>
          </div>
        </div>

        <button className="chatMenuTaxi">
          <i className="fas fa-ellipsis-v"></i>
        </button>
      </div>

      <div className="chatDividerTaxi"></div>

      <div className="chatMessagesTaxi">

        <div className="chatMessageRowTaxi left">
          <div className="chatMessageBubbleTaxi admin">
            <span className="chatMessageTextTaxi">Здравствуйте!</span>
          </div>
          <span className="chatMessageTimeTaxi">Сегодня, 7:02pm</span>
        </div>

        <div className="chatMessageRowTaxi right">
          <div className="chatMessageBubbleTaxi user">
            <span className="chatMessageTextTaxi">Привет! </span>
          </div>
          <span className="chatMessageTimeTaxi user">Сегодня, 7:02pm</span>
        </div>

        <div className="chatMessageRowTaxi left">
          <div className="chatMessageBubbleTaxi admin">
            <span className="chatMessageTextTaxi">Спасиб! </span>
          </div>
          <span className="chatMessageTimeTaxi">Сегодня, 7:03pm</span>
        </div>

        <div className="chatMessageRowTaxi right">
          <div className="chatMessageBubbleTaxi user">
            <span className="chatMessageTextTaxi">Хорошо</span>
          </div>
          <span className="chatMessageTimeTaxi user">Сегодня, 7:04pm</span>
        </div>

        <div className="chatMessageRowTaxi left">
          <div className="chatMessageBubbleTaxi admin">
            <span className="chatMessageTextTaxi">Хорошего дня</span>
          </div>
          <span className="chatMessageTimeTaxi">Сегодня, 7:05pm</span>
        </div>

        <div className="chatMessageRowTaxi right">
          <div className="chatMessageBubbleTaxi user">
            <span className="chatMessageTextTaxi">До свидания!</span>
          </div>
          <span className="chatMessageTimeTaxi user">Сегодня, 7:06pm</span>
        </div>

        <div className="chatMessageRowTaxi left">
          <div className="chatMessageBubbleTaxi admin">
            <span className="chatMessageTextTaxi">Желаю вам прекрасного дня! 😊</span>
          </div>
          <span className="chatMessageTimeTaxi">Сегодня, 7:07pm</span>
        </div>

      </div>

      <div className="chatBottomTaxi">
        <div className="chatInputWrapperTaxi">
          <input 
            type="text" 
            className="chatInputTaxi" 
            placeholder="Введите сюда свои сообщения"
          />
        </div>
        <button className="chatSendBtnTaxi">
          <i className="fas fa-smile"></i>
        </button>
      </div>

    </div>
  );
};

export default ChatSupportPage;