// Scroll Fade-in
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const appearOnScroll = new IntersectionObserver(function(entries, observer){
    entries.forEach(entry => {
        if(!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
    });
}, appearOptions);
faders.forEach(fader => appearOnScroll.observe(fader));

// Demo Penyiraman Tanaman
function sprayWater(plantId){
    const plant = document.getElementById(plantId);
    const leaf = plant.querySelector('.plant-leaf');

    // Leaf animation
    leaf.style.transform = 'scale(1.5) rotate(-10deg)';
    leaf.style.background = '#38A169';
    
    // Simulate water drops with temporary div
    const water = document.createElement('div');
    water.className = 'water-drop';
    plant.appendChild(water);

    setTimeout(() => {
        leaf.style.transform = 'scale(1) rotate(0deg)';
        plant.removeChild(water);
    }, 700);

    // Optional: alert (can dihapus untuk versi lebih profesional)
    alert(`Tanaman ${plantId} telah disiram!`);
}
