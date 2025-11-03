$(function () {
  if ($(window).width() >= 1024) {
    $('.has-mega').hover(
      function () {
        $(this).addClass('on');
      },
      function () {
        $(this).removeClass('on');
      }
    );
  }

  let current = 0;
  const $frame = $(".frame");                 // 트랙
  const $slides = $(".frame li");
  const total = $slides.length;
  const $indicatorDots = $(".indicator .dot");

  // 🔹 슬라이드 한 장의 '실제' 너비(px) 계산 (margin 포함)
  const slideW = () => $slides.eq(0).outerWidth(true);

  function goToSlide(index) {
    current = (index + total) % total;
    const x = -current * slideW();            // 퍼센트 대신 픽셀 사용!
    $frame.css("transform", `translate3d(${x}px,0,0)`);
    $indicatorDots.removeClass("active").eq(current).addClass("active");
  }

  // 자동 슬라이드
  let autoId = setInterval(() => {
    goToSlide(current + 1);
  }, 3000);

  // 창 크기 바뀌면 현재 슬라이드 위치 재계산(소수 픽셀 보정)
  $(window).on('resize', () => goToSlide(current));

  // 인디케이터 클릭
  $indicatorDots.each(function (index) {
    $(this).on("click", function () { goToSlide(index); });
  });

  // 처음 정렬
  goToSlide(0);

  // ... (나머지 브랜드/인스타 드래그, 스크롤, 채팅 위젯 코드 동일)

  // 인디케이터 클릭
  $indicatorDots.each(function (index) {
    $(this).on("click", function () {
      goToSlide(index);
    });
  });
  
  //  메인베너3
  const brandSlider = document.getElementById('brandSlider');
  let isDraggingBrand = false;
  let startXBrand = 0;
  let scrollStartBrand = 0;
  let isMovedBrand = false;

  brandSlider.addEventListener('mousedown', (e) => {
    isDraggingBrand = true;
    isMovedBrand = false;
    startXBrand = e.pageX;
    scrollStartBrand = brandSlider.scrollLeft;
  });

  brandSlider.addEventListener('mousemove', (e) => {
    if (!isDraggingBrand) return;
    const x = e.pageX;
    const distance = x - startXBrand;
    if (Math.abs(distance) > 3) {
      isMovedBrand = true;
      brandSlider.scrollLeft = scrollStartBrand - distance;
    }
  });

  brandSlider.addEventListener('mouseup', () => {
    isDraggingBrand = false;
  });

  brandSlider.addEventListener('mouseleave', () => {
    isDraggingBrand = false;
  });

  brandSlider.addEventListener('click', (e) => {
    if (isMovedBrand) {
      e.preventDefault();
      e.stopPropagation();
    }
  });

  // 인스타그램
  const instaSlider = document.getElementById('instaSlider');
  let isDraggingInsta = false;
  let startXInsta = 0;
  let scrollStartInsta = 0;
  let isMovedInsta = false;

  instaSlider.addEventListener('mousedown', (e) => {
    isDraggingInsta = true;
    isMovedInsta = false;
    startXInsta = e.pageX;
    scrollStartInsta = instaSlider.scrollLeft;
    instaSlider.classList.add('dragging');
  });

  instaSlider.addEventListener('mousemove', (e) => {
    if (!isDraggingInsta) return;
    const x = e.pageX;
    const distance = x - startXInsta;
    if (Math.abs(distance) > 3) {
      isMovedInsta = true;
      instaSlider.scrollLeft = scrollStartInsta - distance;
    }
  });

  instaSlider.addEventListener('mouseup', () => {
    isDraggingInsta = false;
    instaSlider.classList.remove('dragging');
  });

  instaSlider.addEventListener('mouseleave', () => {
    isDraggingInsta = false;
    instaSlider.classList.remove('dragging');
  });

  instaSlider.addEventListener('click', (e) => {
    if (isMovedInsta) {
      e.preventDefault();
      e.stopPropagation();
    }
  });
   $(window).on('scroll', function () {
    $('.shoe').each(function () {
      const shoeTop = $(this).offset().top
      const winBottom = $(window).scrollTop() + $(window).height()

      if (winBottom > shoeTop + 50) {
        $(this).find('.brand-icon').addClass('active')
        $(this).find('.shoe-name').addClass('active')
      }
    })
  })
  $(window).on('scroll', function() {
    $('.fade-in').each(function() {
        var elemTop = $(this).offset().top;               // 요소의 Y좌표
        var viewBottom = $(window).scrollTop() + $(window).height();  // 화면의 하단 Y좌표
        if (viewBottom > elemTop) {  
            // 요소가 화면에 보이는 경우 visible 클래스 부여
            $(this).addClass('visible');
        }
    });
  });
  $(window).scroll(function() {
      if ($(this).scrollTop() > 200) {      // 스크롤 200px 이하일 때
          $('#topBtn').fadeIn();            // 버튼 나타남
      } else {
          $('#topBtn').fadeOut();           // 200px 미만이면 버튼 숨김
      }
  });

  // 버튼 클릭 시 부드럽게 최상단으로 이동
  $('#topBtn').click(function() {
      $('html, body').animate({ scrollTop: 0 }, 'slow');
      return false;  // 기본 동작 (a태그일 경우 앵커 이동 등) 방지
  });

  $(function(){
  // 스크롤 임계값
  const threshold = 300;

  const $widget = $('.chat-widget');
  const $toggle = $('.chat-toggle');
  const $panel  = $('#chatPanel');
  const $close  = $('.chat-close');

  // 스크롤 위치에 따라 위젯 보이기/숨기기
  const onScroll = () => {
    const y = $(window).scrollTop();
    if (y > threshold){
      $widget.addClass('is-visible');
    } else {
      $widget.removeClass('is-visible');
      // 페이지 상단에선 패널도 접기
      $panel.removeClass('is-open');
      $toggle.attr('aria-expanded', 'false');
    }
  };
  $(window).on('scroll', onScroll);
  onScroll(); // 초기 1회

  // 열기/접기 토글
  $toggle.on('click', function(){
    const open = !$panel.hasClass('is-open');
    $panel.toggleClass('is-open', open);
    $toggle.attr('aria-expanded', open ? 'true' : 'false');

    // 처음 열 때 포커스 이동
    if (open) {
      setTimeout(()=> $panel.find('.chat-input input').trigger('focus'), 60);
    }
  });

  // 닫기 버튼 / ESC
  $close.on('click', ()=> {
    $panel.removeClass('is-open');
    $toggle.attr('aria-expanded','false').trigger('focus');
  });
  $(document).on('keydown', (e)=>{
    if (e.key === 'Escape'){
      $panel.removeClass('is-open');
      $toggle.attr('aria-expanded','false');
    }
  });

  // 가짜 전송(데모)
  $('.chat-input').on('submit', function(e){
    e.preventDefault();
    const $input = $(this).find('input');
    const text = $input.val().trim();
    if (!text) return;
    $('.chat-body').append(`<div class="msg me"></div>`);
    $('.chat-body .msg.me:last').text(text);
    $input.val('');
    // 자동 스크롤 하단
    const body = $('.chat-body').get(0);
    body.scrollTop = body.scrollHeight;
  });
});

});