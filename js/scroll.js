const button = document.querySelector('.page-top');

button.addEventListener('click', () => {
  smoothScrollToTop(600); // ← スピード（ミリ秒）
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    button.classList.add('is-active');
  } else {
    button.classList.remove('is-active');
  }
});

// スムーズスクロール関数
function smoothScrollToTop(duration) {
  const start = window.scrollY;
  const startTime = performance.now();

  function scrollStep(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, start * (1 - progress));

    if (elapsed < duration) {
      requestAnimationFrame(scrollStep);
    }
  }

  requestAnimationFrame(scrollStep);
}

$(window).scroll(function () {
  $('.fadein').each(function () {
    var elemPos = $(this).offset().top;
    var scroll = $(window).scrollTop();
    var windowHeight = $(window).height();

    if (scroll > elemPos - windowHeight + 150) {
      $(this).addClass('scrollin');
    }
  });
});

