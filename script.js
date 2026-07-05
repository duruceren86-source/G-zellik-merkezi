// ========= HİZMET VERİLERİ (default fiyatlar) =========
const defaultServicesData = {
    kuaför: [
        { name: "Saç Kesim & Şekillendirme", duration: "45 dk", defaultPrice: "850 TL" },
        { name: "Fön & Saç Şekillendirme", duration: "30 dk", defaultPrice: "450 TL" },
        { name: "Balayage & Ombre", duration: "120 dk", defaultPrice: "1750 TL" },
        { name: "Keratin Bakım", duration: "60 dk", defaultPrice: "1250 TL" }
    ],
    epilasyon: [
        { name: "Buz Lazer Epilasyon", duration: "15-60 dk", defaultPrice: "Sorgula" },
        { name: "Bölgesel İncelme", duration: "45 dk", defaultPrice: "950 TL" },
        { name: "İğneli Epilasyon", duration: "15 dk", defaultPrice: "200 TL/seans" },
        { name: "Klasik Ağda", duration: "20 dk", defaultPrice: "350 TL" }
    ],
    makyaj: [
        { name: "Kalıcı Makyaj Dudak", duration: "90 dk", defaultPrice: "3500 TL" },
        { name: "Kalıcı Makyaj Kaş", duration: "75 dk", defaultPrice: "2800 TL" },
        { name: "Microblading", duration: "90 dk", defaultPrice: "3200 TL" },
        { name: "Powder Brows", duration: "75 dk", defaultPrice: "2900 TL" }
    ],
    kirpik: [
        { name: "İpek Kirpik", duration: "60 dk", defaultPrice: "650 TL" },
        { name: "Kirpik Lifting", duration: "45 dk", defaultPrice: "750 TL" },
        { name: "Kirpik Boyama", duration: "20 dk", defaultPrice: "250 TL" },
        { name: "Lash Botox", duration: "50 dk", defaultPrice: "550 TL" }
    ],
    cilt: [
        { name: "Hydrafacial", duration: "60 dk", defaultPrice: "1950 TL" },
        { name: "Cilt Bakımı", duration: "50 dk", defaultPrice: "850 TL" },
        { name: "Kimyasal Peeling", duration: "40 dk", defaultPrice: "1250 TL" },
        { name: "Oksijen Terapi", duration: "45 dk", defaultPrice: "1450 TL" }
    ],
    tırnak: [
        { name: "Tırnak & JEL", duration: "60 dk", defaultPrice: "550 TL" },
        { name: "Pedikür & Bakım", duration: "50 dk", defaultPrice: "450 TL" },
        { name: "Tırnak Sanatı", duration: "30 dk", defaultPrice: "250 TL" },
        { name: "Protez Tırnak", duration: "75 dk", defaultPrice: "750 TL" }
    ]
};

// Fiyatları yükle veya default ayarla
const PRICE_STORAGE_KEY = "alya_prices";

function loadPrices() {
    const stored = localStorage.getItem(PRICE_STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    // Default fiyatları kaydet
    localStorage.setItem(PRICE_STORAGE_KEY, JSON.stringify(defaultServicesData));
    return JSON.parse(JSON.stringify(defaultServicesData));
}

function savePrices(prices) {
    localStorage.setItem(PRICE_STORAGE_KEY, JSON.stringify(prices));
}

let currentPrices = loadPrices();

// ========= RANDEVU SAATLERİ =========
const days = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const allHours = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"];
const SCHEDULE_STORAGE_KEY = "alya_schedule";

function getDefaultSchedule() {
    let schedule = {};
    days.forEach(day => {
        schedule[day] = {};
        allHours.forEach(hour => {
            schedule[day][hour] = "available";
        });
    });
    return schedule;
}

function loadSchedule() {
    const stored = localStorage.getItem(SCHEDULE_STORAGE_KEY);
    if (stored) return JSON.parse(stored);
    const def = getDefaultSchedule();
    localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(def));
    return def;
}

function saveSchedule(schedule) {
    localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(schedule));
}

let currentSchedule = loadSchedule();

// ========= HİZMETLERİ EKRANA BAS (services.html) =========
function renderServices() {
    for (const [category, services] of Object.entries(currentPrices)) {
        const container = document.getElementById(`service-${category}`);
        if (!container) continue;
        container.innerHTML = "";
        services.forEach(service => {
            const card = document.createElement("div");
            card.className = "service-card";
            card.innerHTML = `
                <h3>${service.name}</h3>
                <div class="price">💰 ${service.defaultPrice}</div>
                <div class="duration">⏱ ${service.duration}</div>
            `;
            container.appendChild(card);
        });
    }
}

// ========= TAKVİMİ GÖSTER (appointment.html) =========
function renderUserCalendar() {
    const calendarDiv = document.getElementById("calendarView");
    if (!calendarDiv) return;
    calendarDiv.innerHTML = "";
    
    days.forEach(day => {
        const dayCard = document.createElement("div");
        dayCard.className = "day-card";
        dayCard.innerHTML = `<div class="day-header">📅 ${day}</div>`;
        const hoursDiv = document.createElement("div");
        hoursDiv.className = "hours-grid";
        
        allHours.forEach(hour => {
            const status = currentSchedule[day][hour];
            const btn = document.createElement("button");
            btn.className = `hour-btn ${status === "available" ? "available" : "booked"}`;
            btn.innerText = hour;
            if (status === "available") {
                btn.onclick = () => {
                    const message = `Merhaba Alya Güzellik Merkezi, ${day} günü ${hour} saati için randevu almak istiyorum.`;
                    const whatsappUrl = `https://wa.me/9055555555555555555?text=${encodeURIComponent(message)}`;
                    window.open(whatsappUrl, "_blank");
                };
            }
            hoursDiv.appendChild(btn);
        });
        dayCard.appendChild(hoursDiv);
        calendarDiv.appendChild(dayCard);
    });
}

// ========= TAB GEÇİŞLERİ (services.html) =========
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    if (!tabBtns.length) return;
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            const activeContent = document.getElementById(`tab-${tabId}`);
            if (activeContent) activeContent.classList.add('active');
        });
    });
}

// ========= YÖNETİCİ PANELİ (admin.html) =========
let tempSchedule = null;
let tempPrices = null;

function renderAdminPanel() {
    const adminContainer = document.getElementById("adminHoursContainer");
    if (!adminContainer) return;
    adminContainer.innerHTML = "";
    
    days.forEach(day => {
        const dayDiv = document.createElement("div");
        dayDiv.className = "day-admin";
        dayDiv.innerHTML = `<strong>${day}</strong>`;
        const hoursWrap = document.createElement("div");
        hoursWrap.className = "admin-hours";
        
        allHours.forEach(hour => {
            const status = tempSchedule[day][hour];
            const btn = document.createElement("button");
            btn.className = `admin-hour-btn ${status === "booked" ? "booked-admin" : "available-admin"}`;
            btn.innerText = hour;
            btn.onclick = () => {
                tempSchedule[day][hour] = tempSchedule[day][hour] === "available" ? "booked" : "available";
                renderAdminPanel();
            };
            hoursWrap.appendChild(btn);
        });
        dayDiv.appendChild(hoursWrap);
        adminContainer.appendChild(dayDiv);
    });
}

function renderPriceEditor() {
    const priceContainer = document.getElementById("priceEditorContainer");
    if (!priceContainer) return;
    priceContainer.innerHTML = "";
    
    for (const [category, services] of Object.entries(tempPrices)) {
        const categoryDiv = document.createElement("div");
        categoryDiv.style.marginBottom = "1rem";
        categoryDiv.innerHTML = `<h4 style="color:#B28B5E; margin-bottom:0.5rem;">${getCategoryName(category)}</h4>`;
        
        services.forEach((service, idx) => {
            const row = document.createElement("div");
            row.className = "price-item";
            row.innerHTML = `
                <span>${service.name}</span>
                <input type="text" id="price_${category}_${idx}" value="${service.defaultPrice}" placeholder="Fiyat">
            `;
            categoryDiv.appendChild(row);
        });
        priceContainer.appendChild(categoryDiv);
    }
}

function getCategoryName(cat) {
    const names = {
        kuaför: "Kuaför & Saç",
        epilasyon: "Epilasyon & İncelme",
        makyaj: "Kalıcı Makyaj",
        kirpik: "Kirpik & Lifting",
        cilt: "Cilt Bakımı",
        tırnak: "Tırnak & Pedikür"
    };
    return names[cat] || cat;
}

function saveAdminChanges() {
    currentSchedule = JSON.parse(JSON.stringify(tempSchedule));
    saveSchedule(currentSchedule);
    alert("Saatler kaydedildi!");
}

function savePriceChanges() {
    for (const [category, services] of Object.entries(tempPrices)) {
        services.forEach((service, idx) => {
            const input = document.getElementById(`price_${category}_${idx}`);
            if (input) {
                service.defaultPrice = input.value;
            }
        });
    }
    currentPrices = JSON.parse(JSON.stringify(tempPrices));
    savePrices(currentPrices);
    alert("Fiyatlar kaydedildi!");
}

function initAdminPanel() {
    const loginBtn = document.getElementById("loginBtn");
    const loginForm = document.getElementById("loginForm");
    const adminContent = document.getElementById("adminContent");
    
    if (!loginBtn) return;
    
    loginBtn.addEventListener("click", () => {
        const password = document.getElementById("adminPassword").value;
        if (password === "1234") {
            loginForm.style.display = "none";
            adminContent.style.display = "block";
            
            // Saatleri yükle
            tempSchedule = JSON.parse(JSON.stringify(currentSchedule));
            renderAdminPanel();
            
            // Fiyatları yükle
            tempPrices = JSON.parse(JSON.stringify(currentPrices));
            renderPriceEditor();
            
            // Kaydet butonları
            document.getElementById("saveScheduleBtn").addEventListener("click", saveAdminChanges);
            document.getElementById("savePricesBtn").addEventListener("click", savePriceChanges);
        } else {
            alert("Şifre yanlış!");
        }
    });
}

// ========= MOBİL MENÜ =========
function initMobileMenu() {
    const btn = document.getElementById("mobileMenuBtn");
    const menu = document.getElementById("mobileMenu");
    if (btn && menu) {
        btn.addEventListener("click", () => {
            menu.classList.toggle("show");
        });
    }
}

// ========= SAYFA BAŞLAT =========
document.addEventListener("DOMContentLoaded", () => {
    renderServices();
    renderUserCalendar();
    initTabs();
    initAdminPanel();
    initMobileMenu();
});