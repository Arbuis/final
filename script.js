document.addEventListener('DOMContentLoaded', function() {
    
    
    const basvuruFormu = document.querySelector('form');
    if (basvuruFormu) {
        basvuruFormu.addEventListener('submit', function(event) {
            
            alert("Başvurunuz başarıyla alınmıştır! Teşekkür ederiz.");
        });
    }

   
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const closeBtn = document.querySelector(".close");
    const images = document.querySelectorAll('.galeri-item');

    if (modal && images.length > 0) {
        images.forEach(function(img) {
            img.addEventListener('click', function() {
                modal.style.display = "flex"; 
                modalImg.src = this.src;
            });
        });

        
        if(closeBtn) {
            closeBtn.onclick = function() {
                modal.style.display = "none";
            }
        }

        
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }
});