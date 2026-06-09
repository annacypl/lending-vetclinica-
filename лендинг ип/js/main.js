document.addEventListener('DOMContentLoaded', function () {
  
  
  const chatModalStyles = document.createElement('style');
  chatModalStyles.textContent = `
    /* Оверлей */
    .chat-modal-overlay {
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(57, 39, 92, 0.6); backdrop-filter: blur(5px);
      z-index: 1001; display: flex; align-items: center; justify-content: center;
      opacity: 0; visibility: hidden; transition: all 0.3s ease;
    }
    .chat-modal-overlay.active { opacity: 1; visibility: visible; }

    /* Само окно */
    .chat-modal {
      background: #FFFFFF; border-radius: 24px; padding: 0;
      max-width: 420px; width: 90%; position: relative;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      transform: translateY(30px) scale(0.95); transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      overflow: hidden; text-align: left;
    }
    .chat-modal-overlay.active .chat-modal { transform: translateY(0) scale(1); }

    /* Шапка окна */
    .chat-modal__header {
      background: linear-gradient(135deg, #E6E6FA 0%, #D8BFD8 100%);
      padding: 30px 32px 25px; text-align: center;
    }
    .chat-modal__title {
      font-family: 'Montserrat Alternates', sans-serif; font-weight: 700;
      font-size: 22px; color: #39275C; margin: 0 0 8px;
    }
    .chat-modal__subtitle {
      font-family: 'Montserrat Alternates', sans-serif; font-size: 14px;
      color: #5D4E7A; margin: 0; opacity: 0.9;
    }

    /* Кнопка закрытия */
    .chat-modal__close {
      position: absolute; top: 16px; right: 16px; background: rgba(255,255,255,0.8);
      border: none; width: 32px; height: 32px; border-radius: 50%;
      font-size: 20px; color: #39275C; cursor: pointer; line-height: 1;
      transition: all 0.2s ease; display: flex; align-items: center; justify-content: center;
    }
    .chat-modal__close:hover { background: #FFFFFF; transform: rotate(90deg); color: #E74C3C; }

    /* Форма */
    .chat-form { padding: 32px; display: flex; flex-direction: column; gap: 16px; }
    
    .chat-form input, .chat-form textarea {
      width: 100%; padding: 16px 20px; border: 2px solid #F0EEF5;
      border-radius: 14px; font-family: 'Montserrat Alternates', sans-serif;
      font-size: 15px; color: #39275C; outline: none; transition: all 0.3s ease;
      box-sizing: border-box; resize: vertical; background: #FAFAFC;
    }
    .chat-form input:focus, .chat-form textarea:focus {
      border-color: #E6E6FA; background: #FFFFFF;
      box-shadow: 0 0 0 4px rgba(230, 230, 250, 0.4);
    }
    .chat-form textarea { min-height: 100px; }
    .chat-form input::placeholder, .chat-form textarea::placeholder { color: #A9A4B5; }

    /* Кнопка отправки */
    .chat-form__submit {
      width: 100%; padding: 18px; background: #39275C; color: #FFFFFF;
      border: none; border-radius: 14px; font-family: 'Montserrat Alternates', sans-serif;
      font-weight: 700; font-size: 16px; cursor: pointer; transition: all 0.3s ease;
      text-transform: lowercase; letter-spacing: 0.5px; margin-top: 8px;
    }
    .chat-form__submit:hover {
      background: #4A377A; transform: translateY(-2px);
      box-shadow: 0 10px 25px -5px rgba(57, 39, 92, 0.4);
    }
    .chat-form__submit:active { transform: translateY(0); }

    /* Экран успеха */
    .chat-success {
      display: none; text-align: center; padding: 50px 32px;
      animation: fadeIn 0.5s ease;
    }
    .chat-success.active { display: block; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    
    .chat-success__icon { font-size: 64px; margin-bottom: 20px; display: inline-block; animation: bounce 1s infinite; }
    @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
    
    .chat-success__title {
      font-family: 'Montserrat Alternates', sans-serif; font-weight: 700;
      font-size: 24px; color: #39275C; margin: 0 0 12px;
    }
    .chat-success__text {
      font-family: 'Montserrat Alternates', sans-serif; font-size: 15px;
      color: #6B657A; margin: 0 0 32px; line-height: 1.6;
    }
    .chat-success__back {
      display: inline-block; padding: 14px 32px; background: transparent;
      color: #39275C; border: 2px solid #E6E6FA; border-radius: 12px;
      font-family: 'Montserrat Alternates', sans-serif; font-weight: 600;
      font-size: 15px; cursor: pointer; transition: all 0.3s ease;
    }
    .chat-success__back:hover { background: #E6E6FA; border-color: #D8BFD8; }
  `;
  document.head.appendChild(chatModalStyles);

 
  const burgerBtn = document.querySelector('.burger-btn');
  const navMenu = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav a');

  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      burgerBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
      
      if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        burgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
    
    document.addEventListener('click', function(e) {
      if (navMenu.classList.contains('active') && 
          !navMenu.contains(e.target) && 
          !burgerBtn.contains(e.target)) {
        burgerBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }

  
  const chatWidget = document.createElement('div');
  chatWidget.className = 'chat-widget';
  chatWidget.innerHTML = `
    <button class="chat-widget__btn" aria-label="Открыть чат">
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12z"/>
        <circle cx="8" cy="10" r="1.2"/><circle cx="12" cy="10" r="1.2"/><circle cx="16" cy="10" r="1.2"/>
      </svg>
    </button>
  `;
  document.body.appendChild(chatWidget);

  const chatOverlay = document.createElement('div');
  chatOverlay.className = 'chat-modal-overlay';
  
  chatOverlay.innerHTML = `
    <div class="chat-modal">
      <button class="chat-modal__close" aria-label="Закрыть">&times;</button>
      <div class="chat-modal__header">
        <h3 class="chat-modal__title">Нужна помощь? 🐾</h3>
        <p class="chat-modal__subtitle">Оставьте заявку, и мы перезвоним вам в течение 15 минут</p>
      </div>
      <form class="chat-form" id="chatForm">
        <input type="text" placeholder="Как к вам обращаться?" required>
        <input type="tel" id="phoneInput" placeholder="+7 (___) ___-__-__" required>
        <textarea placeholder="Что беспокоит вашего питомца?"></textarea>
        <button type="submit" class="chat-form__submit">Отправить заявку</button>
      </form>
      <div class="chat-success" id="chatSuccess">
        <div class="chat-success__icon"></div>
        <h3 class="chat-success__title">Заявка принята!</h3>
        <p class="chat-success__text">Спасибо за доверие!<br>Наши врачи уже изучают ваш запрос<br>и скоро свяжутся с вами.</p>
        <button class="chat-success__back" id="chatBack">Вернуться на сайт</button>
      </div>
    </div>
  `;
  document.body.appendChild(chatOverlay);

  const chatBtn = chatWidget.querySelector('.chat-widget__btn');
  const chatModalClose = chatOverlay.querySelector('.chat-modal__close');
  const chatForm = document.getElementById('chatForm');
  const phoneInput = document.getElementById('phoneInput');
  const chatSuccess = document.getElementById('chatSuccess');
  const chatBack = document.getElementById('chatBack');

  function openChatModal() {
    chatOverlay.classList.add('active');
    chatForm.style.display = 'flex';
    chatSuccess.classList.remove('active');
   
    setTimeout(() => {
        if(chatForm.querySelector('input')) chatForm.querySelector('input').focus();
    }, 400);
  }

  function closeChatModal() {
    chatOverlay.classList.remove('active');
  }

  if(chatModalClose) chatModalClose.addEventListener('click', closeChatModal);
  if(chatBtn) chatBtn.addEventListener('click', openChatModal);
  if(chatBack) chatBack.addEventListener('click', closeChatModal);

  chatOverlay.addEventListener('click', function (e) {
    if (e.target === chatOverlay) closeChatModal();
  });

  
  if(phoneInput) {
    phoneInput.addEventListener('input', function (e) {
      let value = e.target.value.replace(/\D/g, '');
      if (!value.startsWith('7') && !value.startsWith('8')) value = '7' + value;
      else if (value.startsWith('8')) value = '7' + value.slice(1);

      let formattedValue = '+7';
      if (value.length > 1) formattedValue += ' (' + value.substring(1, 4);
      if (value.length >= 4) formattedValue += ') ' + value.substring(4, 7);
      if (value.length >= 7) formattedValue += '-' + value.substring(7, 9);
      if (value.length >= 9) formattedValue += '-' + value.substring(9, 11);
      e.target.value = formattedValue;
    });
  }

  
  if(chatForm) {
    chatForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const cleanPhone = phoneInput.value.replace(/\D/g, '');
      if (cleanPhone.length !== 11) {
        alert('Пожалуйста, введите корректный номер телефона');
        return;
      }
      
      const submitBtn = chatForm.querySelector('.chat-form__submit');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Отправка...';
      submitBtn.disabled = true;

      setTimeout(() => {
        chatForm.style.display = 'none';
        chatSuccess.classList.add('active');
        chatForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1000);
    });
  }
});