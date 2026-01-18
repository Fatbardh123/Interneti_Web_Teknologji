// Pasi faqja është ngarkuar
document.addEventListener('DOMContentLoaded', () => {

  // ===================== Scroll to Top =====================
  const scrollBtn = document.getElementById('fqScrollTop');
  window.addEventListener('scroll', () => {
    scrollBtn.style.display = window.scrollY > 100 ? 'block' : 'none';
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===================== Formulari i përgjithshëm =====================
  const generalForm = document.querySelector('form');
  if (generalForm) {
    generalForm.addEventListener('submit', e => {
      e.preventDefault(); // Parandalon ridërgimin e form-it
      alert('Formulari u dërgua me sukses!');
    });
  }

  // ===================== Modal për Galeri =====================
  const galleryModalEl = document.getElementById('fqGalleryModal');
  const galleryModalImg = document.getElementById('fqModalImg');
  if (galleryModalEl && galleryModalImg) {
    const galleryModal = new bootstrap.Modal(galleryModalEl);

    document.querySelectorAll('.fq-gallery-img').forEach(img => {
      img.addEventListener('click', () => {
        galleryModalImg.src = img.src;
        galleryModal.show();
      });
    });
  }

  // ===================== Modal për Porosi =====================
  const orderModalEl = document.getElementById('fqOrderModal');
  const orderForm = document.getElementById('fqOrderForm');
  const orderDishInput = document.getElementById('orderDish');
  const orderNameInput = document.getElementById('orderName');
  const orderQuantityInput = document.getElementById('orderQuantity');

  if (orderModalEl && orderForm && orderDishInput && orderNameInput && orderQuantityInput) {
    const orderModal = new bootstrap.Modal(orderModalEl);

    // Kur klikohet "Porosit Tani", hap modal dhe vendos emrin e produktit
    document.querySelectorAll('.fq-order-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const dishName = btn.closest('.card').querySelector('.card-title').textContent;
        orderDishInput.value = dishName;
        orderModal.show();
      });
    });

    // Submit i form-it të porosisë
    orderForm.addEventListener('submit', e => {
      e.preventDefault();
      const customerName = orderNameInput.value;
      const quantity = orderQuantityInput.value;
      alert(`Faleminderit, ${customerName}! Porosia juaj për "${orderDishInput.value}" (Sasia: ${quantity}) është pranuar.`);
      orderForm.reset();
      orderModal.hide();
    });
  }

});

