let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountain3 = document.getElementById('mountain3');
let mountain4 = document.getElementById('mountain4');
let river = document.getElementById('river');
let boat = document.getElementById('boat');
let scrolling = document.querySelector(".scrolling");
onscroll = function () {
  let value = scrollY;
  stars.style.left = value + 'px';
  moon.style.top = value * 3 + 'px';
  mountain3.style.top = value * 1.5 + 'px';
  mountain4.style.top = value * 1.4 + 'px';
  river.style.top = value + 'px';
  boat.style.left = value * 2 + 'px';
  if (scrollY >= 100) {
    scrolling.style.fontSize = '100px';
    scrolling.style.position = 'fixed';

    if (scrollY >= 515) {
      scrolling.style.display = 'none';
    } else {
      scrolling.style.display = 'block';
    }
  } else {
    scrolling.style.fontSize = value + 'px';
    scrolling.style.position = 'relative';
    scrolling.style.display = 'block';
  }
  if (scrollY >= 176) {
    document.querySelector('.main').style.background = 'linear-gradient(#376281,#10001f)'; // ليل
  } else {
    document.querySelector('.main').style.background = 'linear-gradient(#200016,#10001f)'; // نهار
  }
}