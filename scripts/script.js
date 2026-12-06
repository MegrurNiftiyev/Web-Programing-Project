const heroGpus = [
  {
    name: "MSI GeForce GTX 1050 Ti 4GT",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/MSI_GTX_1050_TI_4GT_LP.jpg/1280px-MSI_GTX_1050_TI_4GT_LP.jpg"
  },
  {
    name: "ASUS TUF GeForce GTX 1660",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/ASUS_TUF_Gaming_X3_Geforce_GTX_1660_%28cropped%2C_edited%29.jpg/1280px-ASUS_TUF_Gaming_X3_Geforce_GTX_1660_%28cropped%2C_edited%29.jpg"
  },
  {
    name: "Sapphire Radeon RX 580 Nitro+",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Sapphire_RX_580_Nitro%2B.jpg/1280px-Sapphire_RX_580_Nitro%2B.jpg"
  },
  {
    name: "Gigabyte GeForce RTX 4070 Aero",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/2023_Gigabyte_GeForce_RTX_4070_Aero_OC_12GB_%283%29.jpg/1280px-2023_Gigabyte_GeForce_RTX_4070_Aero_OC_12GB_%283%29.jpg"
  },
  {
    name: "Palit GeForce RTX 5090 GameRock",
    img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Palit_GeForce_RTX_5090_Gamerock_20250530_HOF4166_RAW-Export.png/1280px-Palit_GeForce_RTX_5090_Gamerock_20250530_HOF4166_RAW-Export.png"
  }
];

const products = [
  {
    name: "PCForge Core S1",
    category: "Hazır Sistem",
    shortSpec: "i5-12400F / GTX 1660 / 16GB / 512GB",
    price: "1 450 AZN",
    img: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=1200&q=80",
    specs: [
      "Prosessor: Intel Core i5-12400F",
      "Qrafik kart: GTX 1660 Super 6GB",
      "RAM: 16GB DDR4 3200MHz",
      "Yaddaş: 512GB NVMe M.2 SSD",
      "Qida bloku: 600W 80+ Bronze"
    ]
  },
  {
    name: "PCForge Pro X7",
    category: "Hazır Sistem",
    shortSpec: "Ryzen 7 7800X3D / RTX 4070 Ti / 32GB",
    price: "3 890 AZN",
    img: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=1200&q=80",
    specs: [
      "Prosessor: AMD Ryzen 7 7800X3D",
      "Qrafik kart: RTX 4070 Ti Super 16GB",
      "RAM: 32GB DDR5 6000MHz",
      "Yaddaş: 1TB Samsung 990 Pro NVMe",
      "Soyutma: 240mm maye soyutma"
    ]
  },
  {
    name: "PCForge Studio M4",
    category: "İş Stansiyası",
    shortSpec: "i7-14700K / RTX 4070 / 32GB / 2TB",
    price: "3 450 AZN",
    img: "https://images.unsplash.com/photo-1600861194942-f883de0dfe96?w=1200&q=80",
    specs: [
      "Prosessor: Intel Core i7-14700K",
      "Qrafik kart: RTX 4070 12GB",
      "RAM: 32GB DDR5 6000MHz",
      "Yaddaş: 2TB WD Black SN850X",
      "Ana plata: Z790 WiFi"
    ]
  },
  {
    name: "PCForge Lite G1",
    category: "Hazır Sistem",
    shortSpec: "i3-12100F / GTX 1050 Ti / 16GB / 500GB",
    price: "980 AZN",
    img: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=1200&q=80",
    specs: [
      "Prosessor: Intel Core i3-12100F",
      "Qrafik kart: GTX 1050 Ti 4GB",
      "RAM: 16GB DDR4 3200MHz",
      "Yaddaş: 500GB NVMe SSD",
      "Korpus: Minimalist mATX"
    ]
  },
  {
    name: "PCForge Aero R5",
    category: "Hazır Sistem",
    shortSpec: "Ryzen 5 5600 / RX 580 / 16GB / 1TB",
    price: "1 280 AZN",
    img: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=1200&q=80",
    specs: [
      "Prosessor: AMD Ryzen 5 5600",
      "Qrafik kart: Radeon RX 580 8GB",
      "RAM: 16GB DDR4 3600MHz",
      "Yaddaş: 1TB NVMe SSD",
      "Qida bloku: 650W 80+ Bronze"
    ]
  },
  {
    name: "PCForge Creator Z9",
    category: "İş Stansiyası",
    shortSpec: "Ryzen 9 7950X / RTX 4080 / 64GB / 2TB",
    price: "5 200 AZN",
    img: "https://images.unsplash.com/photo-1624705002806-5d72df19c3ad?w=1200&q=80",
    specs: [
      "Prosessor: AMD Ryzen 9 7950X",
      "Qrafik kart: RTX 4080 Super 16GB",
      "RAM: 64GB DDR5 6000MHz",
      "Yaddaş: 2TB PCIe 4.0 NVMe",
      "Soyutma: 360mm maye soyutma"
    ]
  },
  {
    name: "PCForge Compact N2",
    category: "Hazır Sistem",
    shortSpec: "i5-13400F / RTX 4060 / 16GB / 1TB",
    price: "1 950 AZN",
    img: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=1200&q=80",
    specs: [
      "Prosessor: Intel Core i5-13400F",
      "Qrafik kart: RTX 4060 8GB",
      "RAM: 16GB DDR5 5600MHz",
      "Yaddaş: 1TB NVMe SSD",
      "Şəbəkə: WiFi 6 + Bluetooth 5.2"
    ]
  },
  {
    name: "PCForge Office E1",
    category: "Ofis Sistemi",
    shortSpec: "Ryzen 5 5600G / Vega / 16GB / 512GB",
    price: "820 AZN",
    img: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=1200&q=80",
    specs: [
      "Prosessor: AMD Ryzen 5 5600G",
      "Qrafika: İnteqrasiya olunmuş Radeon Vega",
      "RAM: 16GB DDR4 3200MHz",
      "Yaddaş: 512GB NVMe SSD",
      "Səssiz işləmə: Aşağı səs səviyyəsi"
    ]
  }
];

let heroSlider = document.getElementById("heroSlider");
let slideHtml = "";

for (let i = 0; i < heroGpus.length; i++) {
  let cls = "hero-slide";
  if (i === 0) {
    cls = "hero-slide active";
  }
  slideHtml = slideHtml +
    '<div class="' + cls + '">' +
      '<img src="' + heroGpus[i].img + '" alt="' + heroGpus[i].name + '" onerror="this.style.opacity=\'0\'">' +
    '</div>';
}

heroSlider.innerHTML = slideHtml;

let slides = heroSlider.getElementsByClassName("hero-slide");
let curSlide = 0;

function nextHeroSlide() {
  slides[curSlide].classList.remove("active");
  curSlide = curSlide + 1;
  if (curSlide >= slides.length) {
    curSlide = 0;
  }
  slides[curSlide].classList.add("active");
}

setInterval(nextHeroSlide, 5000);

let productGrid = document.getElementById("productGrid");
let cardsHtml = "";

for (let i = 0; i < products.length; i++) {
  cardsHtml = cardsHtml +
    '<article class="product-item" onclick="openLightbox(' + i + ')">' +
      '<div class="product-thumb">' +
        '<img src="' + products[i].img + '" alt="' + products[i].name + '" onerror="this.style.opacity=\'0\'">' +
      '</div>' +
      '<h3>' + products[i].name + '</h3>' +
      '<p class="product-spec">' + products[i].shortSpec + '</p>' +
      '<p class="product-price">' + products[i].price + '</p>' +
    '</article>';
}

productGrid.innerHTML = cardsHtml;

let lightbox = document.getElementById("lightbox");
let lbImg = document.getElementById("lbImg");
let lbCat = document.getElementById("lbCat");
let lbTitle = document.getElementById("lbTitle");
let lbSpecs = document.getElementById("lbSpecs");
let lbPrice = document.getElementById("lbPrice");
let lbClose = document.getElementById("lbClose");

function openLightbox(index) {
  let item = products[index];
  lbImg.style.opacity = "1";
  lbImg.src = item.img;
  lbImg.alt = item.name;
  lbCat.textContent = item.category;
  lbTitle.textContent = item.name;
  lbPrice.textContent = item.price;

  let specHtml = "";
  for (let i = 0; i < item.specs.length; i++) {
    specHtml = specHtml + "<li>" + item.specs[i] + "</li>";
  }
  lbSpecs.innerHTML = specHtml;

  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
}

lbClose.onclick = closeLightbox;

document.onkeydown = function(e) {
  if (e.key === "Escape") {
    closeLightbox();
  }
};

let menuToggle = document.getElementById("menuToggle");
let mobileMenu = document.getElementById("mobileMenu");
let mobileClose = document.getElementById("mobileClose");
let mobileLinks = mobileMenu.getElementsByTagName("a");

menuToggle.onclick = function() {
  mobileMenu.classList.add("open");
};

mobileClose.onclick = function() {
  mobileMenu.classList.remove("open");
};

for (let i = 0; i < mobileLinks.length; i++) {
  mobileLinks[i].onclick = function() {
    mobileMenu.classList.remove("open");
  };
}

let contactForm = document.getElementById("contactForm");

contactForm.onsubmit = function(e) {
  e.preventDefault();

  let name = document.getElementById("userName").value.trim();
  let email = document.getElementById("userEmail").value.trim();
  let msg = document.getElementById("userMsg").value.trim();

  if (name === "" || email === "" || msg === "") {
    alert("Zəhmət olmasa bütün xanaları doldurun.");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Düzgün e-poçt ünvanı daxil edin.");
    return;
  }

  if (msg.length < 10) {
    alert("Mesaj ən azı 10 simvol olmalıdır.");
    return;
  }

  alert("Mesajınız göndərildi.");
  contactForm.reset();
};
