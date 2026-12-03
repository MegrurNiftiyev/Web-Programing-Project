const slides = [
  {
    img: "https://images.unsplash.com/photo-1762723814157-eec923579206?auto=format&fit=crop&w=1600&q=80",
    title: "Təzə Qovrulmuş Espresso",
    text: "Hər səhər yeni çəkilmiş qəhvə dənələri ilə hazırlanan güclü və ətirli espresso."
  },
  {
    img: "https://images.unsplash.com/photo-1561522983-385a76fbb4cb?auto=format&fit=crop&w=1600&q=80",
    title: "Yumşaq Südlü Latte",
    text: "İsti köpüklü süd və balanslı qəhvə dadı ilə gününüzə zərif başlanğıc."
  },
  {
    img: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=1600&q=80",
    title: "Rahat Qəhvə Mühiti",
    text: "Dostlarla görüş və ya sakit iş saatları üçün səmimi məkan."
  },
  {
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80",
    title: "Köpüklü Kapuçino",
    text: "Zərif süd köpüyü və tünd espresso ahəngi ilə klassik dad."
  },
  {
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80",
    title: "Səhər Fasiləsi",
    text: "Günün ən gözəl anlarını təzə dəmlənmiş qəhvə ətri ilə paylaşın."
  }
];

const sliderTrack = document.getElementById("sliderTrack");
let html = "";

for (let i = 0; i < slides.length; i++) {
  const activeClass = i === 0 ? " active" : "";
  html = html +
    '<div class="slide' + activeClass + '" style="background-image: url(\'' + slides[i].img + '\')">' +
      '<div class="slide-overlay">' +
        '<h2>' + slides[i].title + '</h2>' +
        '<p>' + slides[i].text + '</p>' +
      '</div>' +
    '</div>';
}

sliderTrack.innerHTML = html;

const allSlides = sliderTrack.getElementsByClassName("slide");
let curSlide = 0;

function nextSlide() {
  allSlides[curSlide].classList.remove("active");
  curSlide = curSlide + 1;
  if (curSlide >= allSlides.length) {
    curSlide = 0;
  }
  allSlides[curSlide].classList.add("active");
}

setInterval(nextSlide, 4000);
