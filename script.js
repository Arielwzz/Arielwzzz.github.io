function changeLikes(button, value) {
  const box = button.parentNode;
  const span = box.querySelector('.likes');
  let likes = parseInt(span.textContent);

  likes += value;
  if (likes < 0) likes = 0;
  span.textContent = likes;

  span.classList.add('like-anim');
  setTimeout(() => span.classList.remove('like-anim'), 300);

  if (likes === 0) {
    span.style.color = "#555";
  } else if (likes < 10) {
    span.style.color = "#007bff";
  } else if (likes < 30) {
    span.style.color = "#00b894";
  } else {
    span.style.color = "#e84393";
  }

  const product = box.parentNode.querySelector('h2').textContent;
  localStorage.setItem(product, likes);
}

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.card').forEach(card => {
    const product = card.querySelector('h2').textContent;
    const span = card.querySelector('.likes');
    const saved = localStorage.getItem(product);
    if (saved) {
      span.textContent = saved;
    }
  });
});



  span.style.transition = 'transform 0.2s ease';
  span.style.transform = 'scale(1.4)';
  setTimeout(() => {
    span.style.transform = 'scale(1)';
  }, 200);


  span.classList.remove("up","down");
  span.classList.add(value>0 ? "up" : "down");
  setTimeout(()=> span.classList.remove("up","down"), 700);


(function(){
  const carousel = document.getElementById("carousel");
  const slides = Array.from(carousel.querySelectorAll(".slide"));
  let index = 0;
  const total = slides.length;
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  let autoplay = true;
  let interval = null;

  function show(i){
    slides.forEach((s,idx)=>{
      s.style.transform = `translateX(${(idx - i) * 100}%)`;
      s.style.opacity = idx === i ? "1" : "0.5";
    });
  }
  function next(){ index = (index + 1) % total; show(index); }
  function prev(){ index = (index - 1 + total) % total; show(index); }

  show(index);
  interval = setInterval(()=> { if(autoplay) next(); }, 3500);


  nextBtn.addEventListener("click", ()=>{ next(); autoplay=false; });
  prevBtn.addEventListener("click", ()=>{ prev(); autoplay=false; });

  carousel.addEventListener("mouseenter", ()=> autoplay=false);
  carousel.addEventListener("mouseleave", ()=> autoplay=true);
})();

(function(){
  const parallaxEls = document.querySelectorAll("[data-speed]");
  function onScroll(){
    const scrolled = window.scrollY;
    parallaxEls.forEach(el=>{
      const speed = parseFloat(el.getAttribute("data-speed") || "0.1");

      el.style.transform = `translateY(${-(scrolled * speed)}px)`;
    });
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();
})();

(function(){
  const videos = document.querySelectorAll(".product-video");
  const options = { root: null, threshold: 0.5 };

  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      const video = entry.target;
      if(entry.isIntersecting){
      
        video.play().catch(()=>{});
      } else {
        video.pause();
      }
    });
  }, options);

  videos.forEach(v=>{

    io.observe(v);
    v.addEventListener("mouseenter", ()=> v.play().catch(()=>{}));
    v.addEventListener("mouseleave", ()=> v.pause());
  });
})();