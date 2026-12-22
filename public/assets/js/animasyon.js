// intersectionobserver bir öğenin ne zaman görünür hale geldiğini takip eder
// kaynak https://www.youtube.com/watch?v=adqwnu3gs2k
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // ekrana girdigi an show sinifini nesneye ver
            entry.target.classList.add("show");
        } else {
            // ekrandan ciktigi an show sinifini nesneden kaldir
            entry.target.classList.remove("show");
        }
    });
}, {
    threshold: 0.2 // nesnenin %20`si girdigi zaman baslat
});


// hidden sinifina ait elementler
const hiddenElements = document.querySelectorAll(".hidden");
// hidden sinifina ait elementleri izle
hiddenElements.forEach((el) => observer.observe(el));