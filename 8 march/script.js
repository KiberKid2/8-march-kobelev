document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('greeting-form');
    const inputScreen = document.getElementById('input-screen');
    const cardScreen = document.getElementById('card-screen');
    
    // Элементы для вывода
    const greetingText = document.getElementById('greeting-text');
    const senderDisplay = document.getElementById('sender-display');

    // БИБЛИОТЕКА ПОЗДРАВЛЕНИЙ
    // Теперь здесь массивы с несколькими вариантами для каждого
    const messages = {
        mom: [
            "Мамочка, любимая, родная! С 8 Марта! Ты — сердце нашей семьи. Желаю тебе бесконечного счастья, здоровья и чтобы твои глаза всегда сияли от радости. Спасибо за твою мудрость и тепло!",
            "Дорогая мама! Поздравляю с праздником весны! Пусть каждый твой день начинается с улыбки, а заканчивается приятной усталостью от счастливых моментов. Ты самая лучшая!",
            "Мамуля, с 8 Марта! Желаю тебе цвести, как самый прекрасный цветок. Пусть в душе всегда будет весна, а в доме — уют и любовь. Обнимаю крепко!",
            "Любимая мама! Ты — мой ангел-хранитель. В этот день хочу пожелать тебе легкости в жизни, вдохновения и исполнения всех, даже самых заветных желаний!"
        ],
        grandma: [
            "Бабушка, родная! С 8 Марта! Твои руки самые теплые, а сердце самое доброе. Желаю тебе крепкого здоровья, бодрости и долгих-долгих лет жизни. Мы тебя очень любим!",
            "Дорогая бабушка! Поздравляю с праздником весны! Пусть твоя жизнь будет наполнена заботой близких, вкусными пирогами и радостными новостями от внуков!",
            "Любимая бабушка! Ты — хранительница нашего семейного очага. Желаю тебе мира, добра и солнечного настроения в каждый день. С 8 Марта!",
            "Бабулечка, с праздником! Пусть здоровье не подводит, а каждый день приносит только хорошие новости. Оставайся такой же мудрой и доброй!"
        ],
        sister: [
            "Сестренка, с 8 Марта! Ты — мое вдохновение. Желаю тебе быть самой счастливой, любимой и неотразимой. Пусть жизнь будет яркой, как этот весенний день!",
            "Моя дорогая сестра! Поздравляю с праздником! Желаю тебе головокружительного успеха, море цветов и комплиментов. Ты заслуживаешь всего самого лучшего!",
            "Сестренка! С 8 Марта! Пусть сбываются все мечты, а рядом будут только верные друзья и любящие люди. Сияй ярче всех!",
            "Любимая сестра! Желаю тебе легкости на душе, красоты в сердце и удачи в делах. Пусть эта весна принесет тебе что-то чудесное!"
        ]
    };

    // Обработка отправки формы
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const senderName = document.getElementById('sender-name').value;
        const recipientRole = document.getElementById('recipient-role').value;
        const recipientNameInput = document.getElementById('recipient-name').value;
        
        // Определяем обращение
        let recipientTitle = "";
        if (recipientNameInput.trim() !== "") {
            recipientTitle = recipientNameInput;
        } else {
            if (recipientRole === 'mom') recipientTitle = "Мамочка";
            if (recipientRole === 'grandma') recipientTitle = "Бабушка";
            if (recipientRole === 'sister') recipientTitle = "Сестренка";
        }

        // --- ГЛАВНОЕ ИЗМЕНЕНИЕ: СЛУЧАЙНЫЙ ВЫБОР ТЕКСТА ---
        const possibleMessages = messages[recipientRole]; // Получаем массив текстов
        const randomIndex = Math.floor(Math.random() * possibleMessages.length); // Выбираем случайный индекс
        const selectedMessage = possibleMessages[randomIndex]; // Берем текст

        // Формируем итоговый текст
        let fullText = `<strong>Дорогая ${recipientTitle}!</strong><br><br>` + selectedMessage;

        // Заполняем данные на экране
        greetingText.innerHTML = fullText;
        senderDisplay.textContent = senderName;

        // Анимация перехода (скрыть форму, показать открытку)
        inputScreen.style.opacity = '0';
        setTimeout(() => {
            inputScreen.classList.add('hidden');
            cardScreen.classList.remove('hidden');
            
            // Плавное появление карточки
            setTimeout(() => {
                cardScreen.style.opacity = '1';
                cardScreen.style.transform = 'scale(1)';
            }, 50);
        }, 500);
    });

    // Генерация падающих лепестков
    createPetals();
});

function createPetals() {
    const container = document.getElementById('petals-container');
    const petalCount = 30; 

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        const size = Math.random() * 15 + 10;
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${Math.random() * 100}vw`;
        
        const duration = Math.random() * 5 + 5;
        const delay = Math.random() * 5;
        petal.style.animationDuration = `${duration}s`;
        petal.style.animationDelay = `${delay}s`;

        const colors = ['rgba(255, 183, 197, 0.8)', 'rgba(255, 255, 255, 0.8)', 'rgba(255, 105, 180, 0.6)'];
        petal.style.background = colors[Math.floor(Math.random() * colors.length)];

        container.appendChild(petal);
    }
}