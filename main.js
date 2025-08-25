// memanggil icon dan navbar

let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

//types jd//
 const typed = new Typed('.multiple-text', {
      strings: ['<i>web devoloper</i>.', '&amp; idn student.'],
      typeSpeed: 100,
      backSpeed: 100,
      backDelay: 100,
      loop:true
 });