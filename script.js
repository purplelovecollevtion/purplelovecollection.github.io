const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menu?.addEventListener('click', () => nav.classList.toggle('open'));

function order(product){
  const message = `Hello Purple Love Collection, I am interested in the ${product}. Please let me know the available sizes, price and how I can order.`;
  window.open('https://wa.me/233538869884?text=' + encodeURIComponent(message), '_blank');
}
document.getElementById('year').textContent = new Date().getFullYear();
