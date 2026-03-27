let mobil_nav_icon = document.getElementById('mobil-nav-icon');
let aside = document.getElementById('aside');



mobil_nav_icon.addEventListener('click' , function(){

if (aside.style.right === '0px'){
    aside.style.right = "-250px";


}
else {
    aside.style.right = "0px";
}

});

document.addEventListener('click', function(event) {
    
    if (!aside.contains(event.target) && event.target !== mobil_nav_icon) {
        aside.style.right = "-250px"; 
    }
});







const dropdown = document.querySelector('.dropdown');
const dropdownInput = dropdown.querySelector('input');
const dropdownList = dropdown.querySelector('.dropdown-list');

dropdownInput.addEventListener('click', () => {
  dropdownList.style.display = dropdownList.style.display === 'block' ? 'none' : 'block';
});

dropdownList.querySelectorAll('li').forEach(item => {
  item.addEventListener('click', () => {
    dropdownInput.value = item.textContent;
    dropdownList.style.display = 'none';
  });
});

document.addEventListener('click', (e) => {
  if (!dropdown.contains(e.target)) {
    dropdownList.style.display = 'none';
  }
});
  


const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },
});
