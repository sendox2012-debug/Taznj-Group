// 1. Инициализация Telegram WebApp
let tg = window.Telegram.WebApp;
tg.expand(); // Развернуть на весь экран

// 2. ФУНКЦИЯ ПЕРЕКЛЮЧЕНИЯ СТРАНИЦ
function showPage(pageId, navElement) {
    // Скрываем все страницы (включая контакты, если они в .page)
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    // Показываем выбранную страницу
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
        // Прокрутка вверх при переключении (удобно для длинных страниц)
        window.scrollTo(0, 0);
    }

    // Сбрасываем стили навигации
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active-nav'));
    
    // Подсвечиваем активную кнопку
    if (navElement) {
        navElement.classList.add('active-nav');
    }

    // Вибрация (тактильный отклик)
    tg.HapticFeedback.impactOccurred('light');
}

// 3. ФУНКЦИЯ КОДИРОВАНИЯ В HEX (для параметров бота)
function toHex(str) {
    try {
        var s = unescape(encodeURIComponent(str));
        var res = '';
        for (var i = 0; i < s.length; i++) {
            res += s.charCodeAt(i).toString(16).padStart(2, '0');
        }
        return res;
    } catch (e) {
        console.error("Ошибка кодирования:", e);
        return "";
    }
}

// 4. ФУНКЦИЯ ОТПРАВКИ ЗАЯВКИ
function sendOrder() {
    let name = document.getElementById('name').value.trim();
    let phone = document.getElementById('phone').value.trim();
    let comment = document.getElementById('task').value.trim();

    if (!name || !phone) {
        tg.showAlert('⚠️ Пожалуйста, введите имя и номер телефона');
        return;
    }

    // Лимит Telegram start_param — 64 символа. HEX удваивает длину.
    let shortName = name.substring(0, 10);
    let shortComment = comment.substring(0, 5);
    let dataString = shortName + '|' + phone + '|' + shortComment;
    let hexData = toHex(dataString);

    if (hexData.length > 64) {
        tg.showAlert('❌ Данные слишком длинные. Сократите текст.');
        return;
    }

    let botUsername = 'SecretesGoodsBot'; // ПРОВЕРЬТЕ ИМЯ БОТА
    let url = 'https://t.me/' + botUsername + '?start=' + hexData;

    tg.openTelegramLink(url);
}

document.addEventListener('DOMContentLoaded', () => {
    console.log("Mini App Ready");
});

// Поиск

        function filterTab(btn, category) {
            // Визуальное переключение кнопок
            document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
            btn.classList.add('active');
            
            // Сохраняем категорию и фильтруем
            currentCategory = category;
            applyFilters();
        }

        function applyFilters() {
            const searchValue = document.getElementById('servicesSearch').value.toLowerCase();
            const cards = document.querySelectorAll('.card');

            cards.forEach(card => {
                const title = card.querySelector('h3').innerText.toLowerCase();
                
                // Проверка на текст
                const matchesSearch = title.includes(searchValue);
                // Проверка на категорию
                const matchesCategory = (currentCategory === 'all' || card.classList.contains(currentCategory));

                if (matchesSearch && matchesCategory) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        }