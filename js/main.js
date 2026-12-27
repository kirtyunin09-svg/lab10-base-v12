'use strict';

/* ============================================================
    Лабораторная работа № 10. Промисы и async/await.
    Вариант 12 (базовый): получение времени отклика сервера.
   ============================================================ */

/**
 * Имитация запроса времени отклика сервера с задержкой.
 * @param {string} host - адрес сервера
 * @param {number} delay - задержка ответа в мс
 * @returns {Promise<{host: string, responseTime: number}>}
 */
function fetchServerResponseTime(host, delay = 900) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!host || typeof host !== 'string') {
                reject(new Error('Некорректный адрес сервера'));
                return;
            }
            // Имитация измеренного времени отклика (10–120 мс)
            const responseTime = Number((10 + Math.random() * 110).toFixed(1));
            resolve({ host, responseTime });
        }, delay);
    });
}

/**
 * Вывод строки в блок результата.
 * @param {string} outputId - id элемента вывода
 * @param {string} message - текст сообщения
 * @param {boolean} isError - признак ошибки
 */
function log(outputId, message, isError = false) {
    const el = document.getElementById(outputId);
    el.textContent += message + '\n';
    el.classList.toggle('output--error', isError);
}

/**
 * Очистка блока результата.
 * @param {string} outputId - id элемента вывода
 */
function clearOutput(outputId) {
    const el = document.getElementById(outputId);
    el.textContent = '';
    el.classList.remove('output--error');
}

/* ---------- 1. Цепочка then / catch / finally ---------- */
document.getElementById('btn-chain').addEventListener('click', () => {
    const btn = document.getElementById('btn-chain');
    btn.disabled = true;
    clearOutput('output-chain');
    log('output-chain', 'Отправка запроса к серверу...');

    fetchServerResponseTime('srv-telemetry-01', 900)
        .then((data) => {
            log('output-chain', `Сервер ${data.host}: отклик ${data.responseTime} мс`);
            // Передаём значение дальше в следующий then
            return data.responseTime;
        })
        .then((responseTime) => {
            const quality = responseTime < 50 ? 'отличное' : 'удовлетворительное';
            log('output-chain', `Качество канала: ${quality}`);
        })
        .catch((error) => {
            log('output-chain', `Ошибка: ${error.message}`, true);
        })
        .finally(() => {
            log('output-chain', 'Измерение завершено (finally)');
            btn.disabled = false;
        });
});

/* ---------- 2. async / await с try / catch ---------- */
document.getElementById('btn-async').addEventListener('click', async () => {
    const btn = document.getElementById('btn-async');
    btn.disabled = true;
    clearOutput('output-async');

    try {
        log('output-async', 'Ожидание ответа сервера...');
        const data = await fetchServerResponseTime('srv-telemetry-02', 900);
        log('output-async', `Получено: ${data.host} — ${data.responseTime} мс`);
    } catch (error) {
        log('output-async', `Перехвачено: ${error.message}`, true);
    } finally {
        log('output-async', 'Загрузка завершена');
        btn.disabled = false;
    }
});
