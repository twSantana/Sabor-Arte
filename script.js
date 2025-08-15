// Dados dos pratos em destaque
const featuredDishes = [
    {
        id: 1,
        name: "Risotto de Camarão",
        description: "Arroz arbóreo cremoso com camarões frescos, finalizado com parmesão e ervas finas",
        price: "R$ 68,00",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&h=400&fit=crop&crop=center",
        rating: 4.9
    },
    {
        id: 2,
        name: "Salmão Grelhado",
        description: "Filé de salmão grelhado com crosta de ervas, acompanhado de legumes salteados",
        price: "R$ 75,00",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=400&fit=crop&crop=center",
        rating: 4.8
    },
    {
        id: 3,
        name: "Pasta al Tartufo",
        description: "Massa artesanal com molho de trufa negra, cogumelos porcini e parmesão envelhecido",
        price: "R$ 82,00",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=600&h=400&fit=crop&crop=center",
        rating: 4.9
    },
    {
        id: 4,
        name: "Cordeiro Confitado",
        description: "Pernil de cordeiro confitado por 12h, servido com purê de batata doce e redução de vinho",
        price: "R$ 95,00",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=400&fit=crop&crop=center",
        rating: 5.0
    },
    {
        id: 5,
        name: "Tiramisu da Casa",
        description: "Nossa versão especial do clássico italiano, com café expresso e mascarpone artesanal",
        price: "R$ 28,00",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=400&fit=crop&crop=center",
        rating: 4.7
    }
];

// Estado da aplicação
let currentSlide = 0;
let carouselInterval;

// Elementos do DOM
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const carouselContainer = document.getElementById('carousel-container');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const indicators = document.getElementById('indicators');
const reservationBtn = document.getElementById('reservation-btn');
const menuBtn = document.getElementById('menu-btn');
const cardapioBtn = document.getElementById('cardapio-btn');

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
    initializeCarousel();
    initializeReservationForm();
    initializeSmoothScrolling();
    setMinDate();
});

// Função para inicializar o menu mobile
function initializeMobileMenu() {
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Função para inicializar o carrossel
function initializeCarousel() {
    renderCarousel();
    renderIndicators();
    startCarouselAutoplay();

    prevBtn.addEventListener('click', previousSlide);
    nextBtn.addEventListener('click', nextSlide);
}

// Renderizar o carrossel
function renderCarousel() {
    carouselContainer.innerHTML = featuredDishes.map(dish => `
        <div class="carousel-slide w-full flex-shrink-0">
            <div class="dish-card">
                <div class="grid grid-cols-1 lg:grid-cols-2">
                    <div class="dish-image" style="background-image: url('${dish.image}')"></div>
                    <div class="dish-content">
                        <div class="star-rating">
                            ${generateStars(dish.rating)}
                            <span class="ml-2 text-amber-400 font-semibold">${dish.rating}</span>
                        </div>
                        <h3 class="text-3xl font-bold mb-4 text-amber-400">${dish.name}</h3>
                        <p class="text-gray-400">${dish.description}</p>
                        <p class="text-2xl font-bold text-amber-400 mt-2">${dish.price}</p>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Renderizar os indicadores do carrossel
function renderIndicators() {
    indicators.innerHTML = featuredDishes.map((_, index) => `
        <div class="indicator ${index === currentSlide ? 'active' : 'inactive'}" data-slide="${index}"></div>
    `).join('');

    // Adicionar eventos de clique aos indicadores
    const indicatorElements = document.querySelectorAll('.indicator');
    indicatorElements.forEach(indicator => {
        indicator.addEventListener('click', function() {
            currentSlide = parseInt(this.dataset.slide);
            updateCarousel();
        });
    });
}

// Atualizar o carrossel
function updateCarousel() {
    carouselContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    updateIndicators();
}

// Atualizar os indicadores
function updateIndicators() {
    const indicatorElements = document.querySelectorAll('.indicator');
    indicatorElements.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
        indicator.classList.toggle('inactive', index !== currentSlide);
    });
}

// Iniciar o autoplay do carrossel
function startCarouselAutoplay() {
    carouselInterval = setInterval(nextSlide, 5000);
}

// Ir para o próximo slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % featuredDishes.length;
    updateCarousel();
}

// Ir para o slide anterior
function previousSlide() {
    currentSlide = (currentSlide - 1 + featuredDishes.length) % featuredDishes.length;
    updateCarousel();
}