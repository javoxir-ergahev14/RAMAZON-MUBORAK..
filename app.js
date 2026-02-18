// Ramazon taqvimi (namuna ma'lumotlar)
const ramadanDays = [
    { day: 1, date: '2026-02-19', saharlik: '05:30', iftorlik: '18:15' },
    { day: 2, date: '2026-02-20', saharlik: '05:29', iftorlik: '18:16' },
    { day: 3, date: '2026-02-21', saharlik: '05:28', iftorlik: '18:17' },
    { day: 4, date: '2026-02-22', saharlik: '05:27', iftorlik: '18:18' },
    { day: 5, date: '2026-02-23', saharlik: '05:26', iftorlik: '18:19' },
    { day: 6, date: '2026-02-24', saharlik: '05:25', iftorlik: '18:20' },
    { day: 7, date: '2026-02-25', saharlik: '05:24', iftorlik: '18:21' },
    { day: 8, date: '2026-02-26', saharlik: '05:23', iftorlik: '18:22' },
    { day: 9, date: '2026-02-27', saharlik: '05:22', iftorlik: '18:23' },
    { day: 10, date: '2026-02-28', saharlik: '05:21', iftorlik: '18:24'},
    { day: 11, date: '2026-03-01', saharlik: '05:20', iftorlik: '18:25' },
    { day: 12, date: '2026-03-02', saharlik: '05:19', iftorlik: '18:26' },
    { day: 13, date: '2026-03-03', saharlik: '05:18', iftorlik: '18:27' },
    { day: 14, date: '2026-03-04', saharlik: '05:17', iftorlik: '18:28' },
    { day: 15, date: '2026-03-05', saharlik: '05:16', iftorlik: '18:29' },
    { day: 16, date: '2026-03-06', saharlik: '05:15', iftorlik: '18:30' },
    { day: 17, date: '2026-03-07', saharlik: '05:14', iftorlik: '18:31' },
    { day: 18, date: '2026-03-08', saharlik: '05:13', iftorlik: '18:32' },
    { day: 19, date: '2026-03-09', saharlik: '05:12', iftorlik: '18:33' },
    { day: 20, date: '2026-03-10', saharlik: '05:11', iftorlik: '18:34' },
    { day: 21, date: '2026-03-11', saharlik: '05:10', iftorlik: '18:35' },
    { day: 22, date: '2026-03-12', saharlik: '05:09', iftorlik: '18:36' },
    { day: 23, date: '2026-03-13', saharlik: '05:08', iftorlik: '18:37' },
    { day: 24, date: '2026-03-14', saharlik: '05:07', iftorlik: '18:38' },
    { day: 25, date: '2026-03-15', saharlik: '05:06', iftorlik: '18:39' },
    { day: 26, date: '2026-03-16', saharlik: '05:05', iftorlik: '18:40' },
    { day: 27, date: '2026-03-17', saharlik: '05:04', iftorlik: '18:41' },
    { day: 28, date: '2026-03-18', saharlik: '05:03', iftorlik: '18:42' },
    { day: 29, date: '2026-03-19', saharlik: '05:02', iftorlik: '18:43' },
    { day: 30, date: '2026-03-20', saharlik: '05:01', iftorlik: '18:44' }
];

const tarawihSchedule = [
    { day: 1, date: '2026-02-19' },
    { day: 2, date: '2026-02-20' },
    { day: 3, date: '2026-02-21' },
    { day: 4, date: '2026-02-22' },
    { day: 5, date: '2026-02-23' },
    { day: 6, date: '2026-02-24' },
    { day: 7, date: '2026-02-25' },
    { day: 8, date: '2026-02-26' },
    { day: 9, date: '2026-02-27' },
    { day: 10, date: '2026-02-28' },
    { day: 11, date: '2026-03-01' },
    { day: 12, date: '2026-03-02' },
    { day: 13, date: '2026-03-03' },
    { day: 14, date: '2026-03-04' },
    { day: 15, date: '2026-03-05' },
    { day: 16, date: '2026-03-06' },
    { day: 17, date: '2026-03-07' },
    { day: 18, date: '2026-03-08' },
    { day: 19, date: '2026-03-09' },
    { day: 20, date: '2026-03-10' },
    { day: 21, date: '2026-03-11' },
    { day: 22, date: '2026-03-12' },
    { day: 23, date: '2026-03-13' },
    { day: 24, date: '2026-03-14' },
    { day: 25, date: '2026-03-15' },
    { day: 26, date: '2026-03-16' },
    { day: 27, date: '2026-03-17' },
    { day: 28, date: '2026-03-18' },
    { day: 29, date: '2026-03-19' },
    { day: 30, date: '2026-03-20' }
];

const dates = [
    {
        name: 'Ajwa',
        desc: 'Ajwa xurmosi eng mashhur va foydali turlardan biri. U Madinada o‘stiriladi va ko‘plab hadislarda tilga olingan.'
    },
    {
        name: 'Medjool',
        desc: 'Medjool xurmosi yirik va juda shirin bo‘ladi. Energiya va tolaga boy.'
    },
    {
        name: 'Deglet Noor',
        desc: 'Deglet Noor xurmosi eng ko‘p tarqalgan navlardan biri bo‘lib, yumshoq va shirin ta’mga ega.'
    },
    {
        name: 'Barhi',
        desc: 'Barhi xurmosi yumshoq va sersuv, sariq rangli bo‘ladi.'
    },
    {
        name: 'Safawi',
        desc: 'Safawi xurmosi qora rangli, yumshoq va juda shirin.'
    },
    {
        name: 'Sukkari',
        desc: 'Sukkari xurmosi juda shirin va yumshoq, Saudiya Arabistonida mashhur.'
    }
];

const foods = [
    {
        name: 'Somsa',
        img: './images/somsa.jpg',
        desc: 'Go‘shtli yoki kartoshkali somsa Ramazon iftorlik dasturxonining ajralmas taomi.'
    },
    {
        name: 'Norin',
        img: 'https://cdn.ziyouz.com/images/2020/11/19/norin.jpg',
        desc: 'Norin – Ramazon oyida ko‘p tayyorlanadigan an’anaviy taom.'
    },
    {
        name: 'Shurva',
        img: 'https://www.gastronom.ru/binfiles/images/20151013/bc7e2e7b.png',
        desc: 'Shurva – to‘yimli va mazali sho‘rva, saharlik uchun juda foydali.'
    },
    {
        name: 'Palov',
        img: 'https://www.uzbektourism.uz/uploads/media/uzbek_pilaf.jpg',
        desc: 'Palov – Ramazon oyining eng mashhur taomlaridan biri.'
    },
    {
        name: 'Manti',
        img: 'https://www.gastronom.ru/binfiles/images/20151013/0b6e2e7b.jpg',
        desc: 'Manti – bug‘da pishirilgan, go‘shtli yoki sabzavotli taom.'
    },
 
   
   
    {
        name: 'Oshqovoq somsa',
        img: 'https://cdn.ziyouz.com/images/2020/11/19/oshqovoq_somsa.jpg',
        desc: 'Oshqovoqli somsa – Ramazon uchun eng yaxshi yengil taomlardan.'
    },
   
    {
        name: 'Do‘lma',
        img: 'https://cdn.ziyouz.com/images/2020/11/19/dolma.jpg',
        desc: 'Do‘lma – uzum bargiga o‘ralgan go‘shtli taom.'
    },
    {
        name: 'Qaynatma',
        img: 'https://cdn.ziyouz.com/images/2020/11/19/qaynatma.jpg',
        desc: 'Qaynatma – go‘sht va sabzavotdan tayyorlanadigan foydali taom.'
    },
   
    
];


if (document.getElementById('ramadan-calendar')) {
    const tbody = document.querySelector('#ramadan-calendar tbody');
    ramadanDays.forEach(day => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${day.day}</td><td>${day.date}</td><td>${day.saharlik}</td><td>${day.iftorlik}</td>`;
        tbody.appendChild(tr);
    });
}

if (document.getElementById('tarawih-schedule')) {
    const tbody = document.querySelector('#tarawih-schedule tbody');
    tarawihSchedule.forEach(day => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${day.day}</td><td>${day.date}</td>`;
        tbody.appendChild(tr);
    });
}
if (document.getElementById('foods-list')) {
    const foodsList = document.getElementById('foods-list');
    foods.forEach(food => {
        const div = document.createElement('div');
        div.className = 'food-card';
        div.innerHTML = `
            <h3>${food.name}</h3>
            <p>${food.desc}</p>
        `;
        foodsList.appendChild(div);
    });
}

if (document.getElementById('dates-list')) {
    const datesList = document.getElementById('dates-list');
    datesList.innerHTML = '';
    dates.forEach(date => {
        const div = document.createElement('div');
        div.className = 'food-card';
        div.innerHTML = `
            <h3>${date.name}</h3>
            <p>${date.desc}</p>
        `;
        datesList.appendChild(div);
    });
}
