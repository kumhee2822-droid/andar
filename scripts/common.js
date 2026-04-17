const museItem = document.querySelector('.ms_item_swiper');
const atvSwiper = document.querySelector('.atv_swiper');
console.log(museItem, atvSwiper);

const museSlide = new Swiper (museItem,{
    slidesPerView:3,
})
const atvSlide = new Swiper (atvSwiper,{
    slidesPerView:5.5,
    loop:true,
    autoplay:{
        delay:3000, //1000 == 1초s
        pauseOnMouseEnter:true, //마우스가 올라오면 일시정지
        disableOnInteraction:true, //마우스 상호적용 후에 멈출건지, 움직일건지(기본)(false)옵션
    },
})
