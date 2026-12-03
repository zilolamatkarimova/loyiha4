const BOT_TOKEN = "9119712725:AAGr7uULSSJZGsS4jke-KpFKEQ32JCooCLk";
const CHAT_ID = "7876725212";

// Telegramga xabar yuboruvchi asosiy funksiya
function sendToTelegram(text, onSuccess = null) {
  const url = "https://" + "api.telegram.org" + "/bot" + BOT_TOKEN + "/sendMessage";


  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: text
    })
  })
  .then(function(response) { return response.json(); })
  .then(function(data) {
    if (data.ok) {
      if (onSuccess) onSuccess();
    } else {
      alert("Telegram xatosi: " + data.description);
    }
  })
  .catch(function(error) {
    alert("Ulanish xatosi: " + error.message);
  });
}

// ==========================================
// 1. CUSTOM CURSOR & SAVATCHA STILLARI
// ==========================================
(function() {
  const style = document.createElement('style');
  style.innerHTML =
    '@media (hover: hover) and (pointer: fine) { * { cursor: none !important; } }' +
    '.custom-cursor-dot, .custom-cursor-ring { position: fixed; top: 0; left: 0; border-radius: 50%; pointer-events: none; transform: translate(-50%, -50%); z-index: 99999; }' +
    '.custom-cursor-dot { width: 8px; height: 8px; background-color: #d4af37; box-shadow: 0 0 10px rgba(212, 175, 55, 0.8); }' +
    '.custom-cursor-ring { width: 38px; height: 38px; border: 1.5px solid #996515; box-shadow: 0 0 15px rgba(153, 101, 21, 0.25); transition: width 0.25s ease, height 0.25s ease, background-color 0.25s ease, border-color 0.25s ease, transform 0.1s ease; }' +
    '.custom-cursor-ring.hover { width: 58px; height: 58px; background-color: rgba(153, 101, 21, 0.18); border-color: #d4af37; }' +
    '.custom-cursor-ring.click { transform: translate(-50%, -50%) scale(0.82); }' +
    '@media (hover: none) { .custom-cursor-dot, .custom-cursor-ring { display: none; } }' +
    '.cart-modal-overlay { display: none; position: fixed; inset: 0; background: rgba(0, 0, 0, 0.85); backdrop-filter: blur(6px); z-index: 10000; align-items: center; justify-content: center; padding: 20px; }' +
    '.cart-modal-overlay.open { display: flex; }' +
    '.cart-modal { background: #141414; border: 1px solid rgba(212, 175, 55, 0.35); border-radius: 16px; width: 100%; max-width: 480px; max-height: 90vh; overflow-y: auto; padding: 25px; color: #fff; box-shadow: 0 20px 50px rgba(0,0,0,0.7); }' +
    '.cart-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 15px; margin-bottom: 15px; }' +
    '.cart-header h2 { color: #d4af37; margin: 0; font-size: 22px; }' +
    '.close-cart-btn { background: none; border: none; color: #aaa; font-size: 26px; line-height: 1; }' +
    '.cart-items-list { max-height: 200px; overflow-y: auto; margin-bottom: 15px; }' +
    '.cart-item-row { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.07); }' +
    '.cart-item-controls { display: flex; align-items: center; gap: 8px; }' +
    '.qty-btn { background: #252525; border: 1px solid #d4af37; color: #d4af37; width: 26px; height: 26px; border-radius: 6px; font-weight: bold; }' +
    '.cart-total { font-size: 18px; font-weight: bold; color: #d4af37; text-align: right; margin-bottom: 18px; }' +
    '.cart-form input, .cart-form select { width: 100%; padding: 12px; margin-bottom: 12px; background: #1e1e1e; border: 1px solid rgba(212, 175, 55, 0.3); border-radius: 8px; color: #fff; font-size: 14px; box-sizing: border-box; }' +
    '.checkout-submit-btn { width: 100%; padding: 14px; background: #d4af37; color: #000; font-weight: bold; border: none; border-radius: 8px; font-size: 16px; transition: 0.3s; }' +
    '.checkout-submit-btn:hover { background: #e5c158; }';

  document.head.appendChild(style);

  const dot = document.createElement('div');
  dot.className = 'custom-cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'custom-cursor-ring';
  document.body.append(dot, ring);

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  window.addEventListener('mousemove', function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  });

  function animate() {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    requestAnimationFrame(animate);
  }
  animate();

  document.addEventListener('mouseover', function(e) {
    if (e.target.closest('a, button, input, select, textarea, [role="button"]')) {
      ring.classList.add('hover');
    }
  });
  document.addEventListener('mouseout', function(e) {
    if (e.target.closest('a, button, input, select, textarea, [role="button"]')) {
      ring.classList.remove('hover');
    }
  });
  window.addEventListener('mousedown', function() { ring.classList.add('click'); });
  window.addEventListener('mouseup', function() { ring.classList.remove('click'); });
})();

// ==========================================
// 2. ASOSIY FUNKSIYALAR
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', function() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() { navLinks.classList.toggle('active'); });
    document.querySelectorAll('.nav-links a').forEach(function(link) {
      link.addEventListener('click', function() { navLinks.classList.remove('active'); });
    });
  }

  // SAVATCHA (ORDERS) TIZIMI
  let cart = JSON.parse(localStorage.getItem('ipakYoliCart')) || [];

  const modalHTML =
    '<div class="cart-modal-overlay" id="cartModalOverlay">' +
      '<div class="cart-modal">' +
        '<div class="cart-header">' +
          '<h2>Your Order (Savatcha)</h2>' +
          '<button class="close-cart-btn" id="closeCartBtn">&times;</button>' +
        '</div>' +
        '<div class="cart-items-list" id="cartItemsList"></div>' +
        '<div class="cart-total" id="cartTotal">Jami: 0 UZS</div>' +
        '<form class="cart-form" id="checkoutForm">' +
          '<input type="text" id="orderCustName" placeholder="Ismingiz (masalan: Azizbek)" required>' +
          '<input type="tel" id="orderCustPhone" placeholder="Telefon raqamingiz (+998 90 123 45 67)" required>' +
          '<select id="orderType">' +
            '<option value="Delivery (Yetkazib berish)">Yetkazib berish (Delivery)</option>' +
            '<option value="Takeaway (Olib ketish)">Ozim olib ketaman (Takeaway)</option>' +
            '<option value="Dine-in (Restoranda)">Restoran ichida (Dine-in)</option>' +
          '</select>' +
          '<input type="text" id="orderAddress" placeholder="Manzil yoki stol raqami (ixtiyoriy)">' +
          '<button type="submit" class="checkout-submit-btn">Buyurtmani tasdiqlash</button>' +
        '</form>' +
      '</div>' +
    '</div>';

  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const orderBtn = document.getElementById('order-btn') || document.querySelector('.btn-orders');
  const orderCountEl = document.getElementById('order-count');
  const cartModalOverlay = document.getElementById('cartModalOverlay');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartTotalEl = document.getElementById('cartTotal');
  const checkoutForm = document.getElementById('checkoutForm');

  function saveAndUpdateCart() {
    localStorage.setItem('ipakYoliCart', JSON.stringify(cart));
    const totalCount = cart.reduce(function(sum, item) { return sum + item.qty; }, 0);

    if (orderCountEl) {
      orderCountEl.textContent = totalCount;
    } else if (orderBtn) {
      orderBtn.textContent = "Orders (" + totalCount + ")";
    }
    renderCartItems();
  }

  function parsePrice(priceStr) {
    return parseInt(priceStr.replace(/[^0-9]/g, ''), 10) || 0;
  }

  function renderCartItems() {
    if (!cartItemsList) return;
    if (cart.length === 0) {
      cartItemsList.innerHTML = '<p style="color:#888; text-align:center; padding:20px 0;">Savatchangiz hozircha bosh.</p>';
      cartTotalEl.textContent = "Jami: 0 UZS";
      return;
    }

    let html = '';
    let totalSum = 0;

    cart.forEach(function(item, idx) {
      const itemTotal = item.priceNum * item.qty;
      totalSum += itemTotal;
      html +=
        '<div class="cart-item-row">' +
          '<div>' +
            '<strong>' + item.name + '</strong><br>' +
            '<small style="color:#aaa;">' + item.priceNum.toLocaleString() + ' UZS x ' + item.qty + '</small>' +
          '</div>' +
          '<div class="cart-item-controls">' +
            '<button type="button" class="qty-btn" onclick="changeQty(' + idx + ', -1)">-</button>' +
            '<span>' + item.qty + '</span>' +
            '<button type="button" class="qty-btn" onclick="changeQty(' + idx + ', 1)">+</button>' +
          '</div>' +
        '</div>';
    });

    cartItemsList.innerHTML = html;
    cartTotalEl.textContent = "Jami: " + totalSum.toLocaleString() + " UZS";
  }

  window.changeQty = function(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveAndUpdateCart();
  };

  if (orderBtn) {
    orderBtn.addEventListener('click', function(e) {
      e.preventDefault();
      renderCartItems();
      cartModalOverlay.classList.add('open');
    });
  }

  if (closeCartBtn) {
    closeCartBtn.addEventListener('click', function() { cartModalOverlay.classList.remove('open'); });
  }

  if (cartModalOverlay) {
cartModalOverlay.addEventListener('click', function(e) {
if (e.target === cartModalOverlay) cartModalOverlay.classList.remove('open');
});
}
if (checkoutForm) {
checkoutForm.addEventListener('submit', function(e) {
e.preventDefault();
if (cart.length === 0) {
alert("Iltimos, avval menyudan taom tanlang!");
return;
}
const custName = document.getElementById('orderCustName').value;
const custPhone = document.getElementById('orderCustPhone').value;
const orderType = document.getElementById('orderType').value;
const address = document.getElementById('orderAddress').value || "Korsatilmagan";
let itemsText = '';
let grandTotal = 0;
cart.forEach(function(item, i) {
const sub = item.priceNum * item.qty;
grandTotal += sub;
itemsText += (i + 1) + ". " + item.name + " — " + item.qty + " ta (" + sub.toLocaleString() + " UZS)\n";
});
const message = "🍽 YANGI TAOM BUYURTMASI!\n\n" +
"👤 Mijoz: " + custName + "\n" +
"📞 Telefon: " + custPhone + "\n" +
"🚚 Xizmat turi: " + orderType + "\n" +
"📍 Manzil/Stol: " + address + "\n\n" +
"🛒 Buyurtmalar:\n" + itemsText + "\n" +
"💰 Jami summa: " + grandTotal.toLocaleString() + " UZS";
sendToTelegram(message, function() {
alert("Rahmat, " + custName + "! Buyurtmangiz qabul qilindi. Tez orada siz bilan boglanamiz.");
cart = [];
saveAndUpdateCart();
checkoutForm.reset();
cartModalOverlay.classList.remove('open');
});
});
}
saveAndUpdateCart();
// MENU KARUSEL VA "ORDER" TUGMASI
const allPlates = Array.from(document.querySelectorAll('.plate-item'));
const catPills = document.querySelectorAll('.cat-pill');
const bgTitle = document.getElementById('bg-title');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const dishNameEl = document.getElementById('active-dish-name');
const dishPriceEl = document.getElementById('active-dish-price');
const activeOrderBtn = document.getElementById('active-order-btn');
if (allPlates.length > 0) {
let activeCategory = 'National Foods';
let filteredPlates = [];
let current = 0;
function filterByCategory(category) {
activeCategory = category;
filteredPlates = [];
allPlates.forEach(function(plate) {
if (plate.getAttribute('data-cat') === category) {
plate.classList.remove('hidden-cat');
filteredPlates.push(plate);
} else {
plate.classList.add('hidden-cat');
plate.classList.remove('center', 'left', 'right', 'far-left', 'far-right');
}
});
current = 0;
if (bgTitle) {
bgTitle.style.opacity = '0';
setTimeout(function() {
bgTitle.textContent = category;
bgTitle.style.opacity = '1';
}, 180);
}
renderConveyor();
}
function renderConveyor() {
const total = filteredPlates.length;
if (total === 0) return;
const prevIndex = (current - 1 + total) % total;
const nextIndex = (current + 1) % total;
filteredPlates.forEach(function(plate, i) {
plate.className = 'plate-item';
if (i === current) {
plate.classList.add('center');
} else if (i === prevIndex && total > 1) {
plate.classList.add('left');
} else if (i === nextIndex && total > 2) {
plate.classList.add('right');
} else if (i < current) {
plate.classList.add('far-left');
} else {
plate.classList.add('far-right');
}
});
const currentPlate = filteredPlates[current];
if (dishNameEl && dishPriceEl) {
dishNameEl.textContent = currentPlate.getAttribute('data-name');
dishPriceEl.textContent = currentPlate.getAttribute('data-price');
}
}
function nextSlide() {
if (filteredPlates.length <= 1) return;
current = (current + 1) % filteredPlates.length;
renderConveyor();
}
function prevSlide() {
if (filteredPlates.length <= 1) return;
current = (current - 1 + filteredPlates.length) % filteredPlates.length;
renderConveyor();
}
filterByCategory(activeCategory);
let autoTimer = setInterval(nextSlide, 3200);
function resetTimer() {
clearInterval(autoTimer);
autoTimer = setInterval(nextSlide, 3200);
}
if (nextBtn) nextBtn.addEventListener('click', function() { nextSlide(); resetTimer(); });
if (prevBtn) prevBtn.addEventListener('click', function() { prevSlide(); resetTimer(); });
catPills.forEach(function(pill) {
pill.addEventListener('click', function() {
catPills.forEach(function(p) { p.classList.remove('active'); });
pill.classList.add('active');
filterByCategory(pill.getAttribute('data-filter'));
resetTimer();
});
});
if (activeOrderBtn) {
activeOrderBtn.addEventListener('click', function() {
const currentPlate = filteredPlates[current];
const name = currentPlate.getAttribute('data-name');
const priceStr = currentPlate.getAttribute('data-price');
const priceNum = parsePrice(priceStr);
const existing = cart.find(function(item) { return item.name === name; });
if (existing) {
existing.qty += 1;
} else {
cart.push({ name: name, priceNum: priceNum, qty: 1 });
}
saveAndUpdateCart();
activeOrderBtn.textContent = 'Added ✓';
setTimeout(function() {
activeOrderBtn.textContent = 'Order';
}, 900);
});
}
}
// CONTACT US & STOL BRON QILISH (Book a Table)
const tabBtns = document.querySelectorAll('.tab-btn');
const guestsGroup = document.getElementById('guestsGroup');
const dateGroup = document.getElementById('dateGroup');
const submitBtn = document.querySelector('.submit-btn');
const contactForm = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');
if (contactForm) {
contactForm.setAttribute('novalidate', true);
let currentMode = 'reservation';
tabBtns.forEach(function(btn) {
btn.addEventListener('click', function() {
tabBtns.forEach(function(b) { b.classList.remove('active'); });
btn.classList.add('active');
currentMode = btn.getAttribute('data-type');
if (currentMode === 'message') {
guestsGroup.style.display = 'none';
dateGroup.style.display = 'none';
submitBtn.textContent = 'Send Message';
} else {
guestsGroup.style.display = 'block';
dateGroup.style.display = 'block';
submitBtn.textContent = 'Book a Table';
}
});
});
contactForm.addEventListener('submit', function(e) {
e.preventDefault();
const name = document.getElementById('name').value;
const phone = document.getElementById('phone').value;
const guests = document.getElementById('guests').value;
const date = document.getElementById('date').value || "Korsatilmagan";
const msg = document.getElementById('message').value || "Yoq";
if (!name || !phone) {
alert("Iltimos, ismingiz va telefon raqamingizni kiriting!");
return;
}
let telegramMessage = '';
if (currentMode === 'reservation') {
telegramMessage = "🪑 YANGI STOL BRONI (Book a Table)!\n\n" +
"👤 Mijoz: " + name + "\n" +
"📞 Telefon: " + phone + "\n" +
"👥 Odam soni: " + guests + " kishi\n" +
"📅 Sana va vaqt: " + date + "\n" +
"📝 Qoshimcha izoh: " + msg;
} else {
telegramMessage = "✉️ SAYTDAN YANGI XABAR!\n\n" +
"👤 Mijoz: " + name + "\n" +
"📞 Telefon: " + phone + "\n" +
"💬 Xabar: " + msg;
}
sendToTelegram(telegramMessage, function() {
if (feedback) {
feedback.style.display = 'block';
feedback.textContent = currentMode === 'reservation'
? "Rahmat, " + name + "! Stol band qilish sorovingiz qabul qilindi. Tez orada operatorimiz boglanadi."
: "Rahmat, " + name + "! Xabaringiz muvaffaqiyatli yuborildi.";
setTimeout(function() {
feedback.style.display = 'none';
}, 5000);
}
contactForm.reset();
});
});
}
});