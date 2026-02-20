let field = document.querySelector('#field');
let message = document.querySelector('#message');
let historyBox = document.querySelector('#history-list');

let allCities = [
    'абакан', 'астрахань', 'архангельск', 'алматы', 'астана', 'актау',
    'берлин', 'брянск', 'баку', 'брест', 'бишкек',
    'воронеж', 'владивосток', 'вена', 'варшава', 'витебск',
    'гродно', 'гомель', 'грац', 'геленджик',
    'донецк', 'дублин', 'днепр', 'екатеринбург', 'ессентуки',
    'железноводск', 'женева', 'зеленоград', 'иркутск', 'ижевск',
    'казань', 'киев', 'курск', 'костанай', 'лондон', 'липецк',
    'москва', 'минск', 'мадрид', 'мурманск', 'новосибирск', 'норильск',
    'орел', 'омск', 'оренбург', 'париж', 'прага', 'пермь',
    'ростов', 'рига', 'рим', 'рязань', 'самара', 'саратов', 'сочи',
    'томск', 'тула', 'тюмень', 'уфа', 'ульяновск', 'хабаровск',
    'челябинск', 'чита', 'элиста', 'якутск', 'ярославль'
];

let usedCities = [];

field.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        let userCity = this.value.trim().toLowerCase();
        
        if (userCity === '') return;

        if (!allCities.includes(userCity)) {
            showError("Я не знаю такого города (или его нет в моей базе).");
            return;
        }

        if (usedCities.includes(userCity)) {
            showError("Этот город уже был назван!");
            return;
        }

        if (usedCities.length > 0) {
            let lastGameCity = usedCities[usedCities.length - 1];
            let requiredLetter = getValidLetter(lastGameCity);
            
            if (userCity[0] !== requiredLetter) {
                showError(`Нужен город на букву "${requiredLetter.toUpperCase()}"!`);
                return;
            }
        }

        processMove('Вы', userCity);
        this.value = '';

       
        setTimeout(robotTurn, 800);
    }
});

function robotTurn() {
    let lastCity = usedCities[usedCities.length - 1];
    let letterNeeded = getValidLetter(lastCity);


    let found = allCities.find(c => c[0] === letterNeeded && !usedCities.includes(c));

    if (found) {
        processMove('Робот', found);
        message.style.color = 'black';
        message.textContent = `Робот ответил: ${capitalize(found)}. Ваш ход на "${getValidLetter(found).toUpperCase()}"`;
    } else {
        message.textContent = "Я не могу найти город на эту букву... Вы победили!";
        field.disabled = true;
    }
}

function processMove(player, city) {
    usedCities.push(city);
    let item = document.createElement('div');
    item.textContent = `${player}: ${capitalize(city)}`;
    historyBox.prepend(item);
}

function getValidLetter(city) {
    let last = city.slice(-1);
    if (['ь', 'ы', 'ъ'].includes(last)) {
        return city.slice(-2, -1);
    }
    return last;
}

function showError(text) {
    message.textContent = text;
    message.style.color = 'red';
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}