// Movie data
const movieData = {
    trending: [
        {
            title: "The Dark Knight",
            image: "https://m.media-amazon.com/images/M/MV5BMTk4ODQzNDY3Ml5BMl5BanBnXkFtZTcwODA0NTM4Nw@@._V1_FMjpg_UX1000_.jpg",
            rating: "97% Match"
        },
        {
            title: "Inception",
            image: "https://wallpapercat.com/w/full/9/6/1/304867-1536x2732-iphone-hd-inception-background-image.jpg",
            rating: "95% Match"
        },
        {
            title: "Interstellar",
            image: "https://w0.peakpx.com/wallpaper/438/840/HD-wallpaper-interstellar-2014-movie-poster.jpg",
            rating: "89% Match"
        },
        {
            title: "The Matrix",
            image: "https://c8.alamy.com/comp/2K4TMJ5/the-matrix-1999-the-matrix-movie-poster-keanu-reeves-2K4TMJ5.jpg",
            rating: "92% Match"
        },
        {
            title: "Blade Runner 2049",
            image: "https://play-lh.googleusercontent.com/7lXbgQyO5qIRrLERK8NoR7qnd5qUpu8AjFAQvru82Ljfo4pAdt43F0VYal46DbhQ3tWBbqi5Dbx7kF7hNw=w240-h480-rw",
            rating: "86% Match"
        },
        {
            title: "Mad Max: Fury Road",
            image: "https://c8.alamy.com/comp/2JE3D3B/movie-poster-mad-max-fury-road-2015-2JE3D3B.jpg",
            rating: "91% Match"
        },
        {
            title: "Dune",
            image: "https://wallpapercat.com/w/full/7/e/6/117561-1382x2060-phone-hd-dune-2021-background-photo.jpg",
            rating: "88% Match"
        },
        {
            title: "Spider-Man: Into the Spider-Verse",
            image: "https://upload.wikimedia.org/wikipedia/en/thumb/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png/250px-Spider-Man_Into_the_Spider-Verse_poster.png",
            rating: "94% Match"
        }
    ],
    toprated: [
        {
            title: "The Shawshank Redemption",
            image: "https://m.media-amazon.com/images/I/71vsGytsjgL._UF1000,1000_QL80_.jpg",
            rating: "99% Match"
        },
        {
            title: "The Godfather",
            image: "https://hdmoviecodes.com/cdn/shop/products/godfatherpar2hd.jpg?v=1673920902",
            rating: "98% Match"
        },
        {
            title: "Schindler's List",
            image: "https://www.uphe.com/sites/default/files/styles/scale__319w_/public/2018/10/schindler2018_poster.webp?itok=X1Nxn1YO",
            rating: "96% Match"
        },
        {
            title: "Pulp Fiction",
            image: "https://images-cdn.ubuy.co.in/6627dbaf6fd5f97c0c3af955-classic-movie-pulp-fiction-posters-hd.jpg",
            rating: "95% Match"
        },
        {
            title: "The Lord of the Rings",
            image: "https://goldenglobes.com/wp-content/uploads/2023/10/the_lord_of_the_rings_the_return_of_the_king_2003.jpg?w=600?w=600",
            rating: "94% Match"
        },
        {
            title: "Fight Club",
            image: "https://wallpapers.com/images/hd/actors-of-fight-club-ibgirl59hxvxr5y4.jpg",
            rating: "93% Match"
        },
        {
            title: "Forrest Gump",
            image: "https://c8.alamy.com/comp/2NKT66A/forrest-gump-1994-directed-by-robert-zemeckis-credit-paramount-pictures-album-2NKT66A.jpg",
            rating: "92% Match"
        },
        {
            title: "Goodfellas",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDpSYsptX0L20PtVT24kYSdIe6qLrJcoCJMg&s",
            rating: "91% Match"
        }
    ],
    newreleases: [
        {
            title: "The Batman",
            image: "https://admin.sportshackster.com/WallPaperMedia/PlayerWallPaperImage/batman-20_63864269116953.2.jpg",
            rating: "87% Match"
        },
        {
            title: "Top Gun: Maverick",
            image: "https://m.media-amazon.com/images/M/MV5BOTZkYzAyYjItYTllNS00MzdjLWE3ZDEtMTQ2ZDg0MDZjYzk3XkEyXkFqcGc@._V1_.jpg",
            rating: "89% Match"
        },
        {
            title: "Everything Everywhere All at Once",
            image: "https://assets-in.bmscdn.com/iedb/movies/images/extra/vertical_logo/mobile/thumbnail/xxlarge/everything-everywhere-all-at-once-et00337077-1675229806.jpg",
            rating: "93% Match"
        },
        {
            title: "Avatar: The Way of Water",
            image: "https://m.media-amazon.com/images/S/pv-target-images/f0535dd61f56bddd6ee7f3bfb765645e45d78f373418ae37ee5103cf6eebbff0.jpg",
            rating: "85% Match"
        },
        {
            title: "Black Panther: Wakanda Forever",
            image: "https://chhsnews.net/wp-content/uploads/2023/01/wakanda-forever-poster-button-1664815714839.jpg",
            rating: "82% Match"
        },
        {
            title: "Nope",
            image: "https://www.hollywoodreporter.com/wp-content/uploads/2021/07/UJP_Tsr1Sheet11_9x16_RGB_1-EMBED-2021.jpg",
            rating: "80% Match"
        },
        {
            title: "Elvis",
            image: "https://i.pinimg.com/736x/6e/f5/ee/6ef5eea8bd2fe712eeb3c18d24b1195e.jpg",
            rating: "88% Match"
        },
        {
            title: "The Northman",
            image: "https://m.media-amazon.com/images/M/MV5BYzgwM2JiY2MtNWQ5OC00NDc1LWExMjYtYmY2YjViZmViYWM5XkEyXkFqcGc@._V1_.jpg",
            rating: "84% Match"
        }
    ],
    action: [
        {
            title: "John Wick: Chapter 4",
            image: "https://posterspy.com/wp-content/uploads/2023/01/gbdfghtfj.jpg",
            rating: "91% Match"
        },
        {
            title: "Mission: Impossible - Dead Reckoning",
            image: "https://upload.wikimedia.org/wikipedia/en/e/ed/Mission-_Impossible_%E2%80%93_Dead_Reckoning_Part_One_poster.jpg",
            rating: "89% Match"
        },
        {
            title: "Fast X",
            image: "https://cdn.moviefone.com/image-assets/9485/zOCnMPoUxgJK1RFPfN4PcnT16gr.jpg?d=360x540&q=30",
            rating: "78% Match"
        },
        {
            title: "Spider-Man: No Way Home",
            image: "https://images.moviesanywhere.com/5a7e82e7749d6dd8e447fcfeec50c064/55462afc-41ad-4322-ad46-1caca29fcc36.jpg",
            rating: "93% Match"
        },
        {
            title: "Avengers: Endgame",
            image: "https://i.pinimg.com/736x/dd/a9/a0/dda9a0f55225253f670ea3a34f9482e2.jpg",
            rating: "94% Match"
        },
        {
            title: "Wonder Woman 1984",
            image: "https://m.media-amazon.com/images/M/MV5BYTdkYjI0M2ItMmUxZi00YjU1LTgwM2ItODgxNDY0ODZhZDQzXkEyXkFqcGc@._V1_.jpg",
            rating: "76% Match"
        },
        {
            title: "Extraction",
            image: "https://m.media-amazon.com/images/M/MV5BNDBhMmI3OWYtZTA2Ny00Y2RjLTliMWQtYWY5MGIwN2RlZGFjXkEyXkFqcGc@._V1_.jpg",
            rating: "83% Match"
        },
        {
            title: "The Old Guard",
            image: "https://m.media-amazon.com/images/M/MV5BOTY1MThmMTMtODQyNi00ZDZhLTgwNzAtZGI2NmM1NjVjMDZjXkEyXkFqcGc@._V1_.jpg",
            rating: "81% Match"
        }
    ],
    comedy: [
        {
            title: "Knives Out",
            image: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "85% Match"
        },
        {
            title: "The Grand Budapest Hotel",
            image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "87% Match"
        },
        {
            title: "Parasite",
            image: "https://images.pexels.com/photos/7991650/pexels-photo-7991650.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "92% Match"
        },
        {
            title: "Jojo Rabbit",
            image: "https://images.pexels.com/photos/7991580/pexels-photo-7991580.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "83% Match"
        },
        {
            title: "The Nice Guys",
            image: "https://images.pexels.com/photos/7991693/pexels-photo-7991693.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "80% Match"
        },
        {
            title: "Game Night",
            image: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "78% Match"
        },
        {
            title: "Tag",
            image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "74% Match"
        },
        {
            title: "Booksmart",
            image: "https://images.pexels.com/photos/7991650/pexels-photo-7991650.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "82% Match"
        }
    ],
    horror: [
        {
            title: "Get Out",
            image: "https://images.pexels.com/photos/7991580/pexels-photo-7991580.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "88% Match"
        },
        {
            title: "Hereditary",
            image: "https://images.pexels.com/photos/7991693/pexels-photo-7991693.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "85% Match"
        },
        {
            title: "A Quiet Place",
            image: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "87% Match"
        },
        {
            title: "Midsommar",
            image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "81% Match"
        },
        {
            title: "The Conjuring",
            image: "https://images.pexels.com/photos/7991650/pexels-photo-7991650.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "83% Match"
        },
        {
            title: "It",
            image: "https://images.pexels.com/photos/7991580/pexels-photo-7991580.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "79% Match"
        },
        {
            title: "Us",
            image: "https://images.pexels.com/photos/7991693/pexels-photo-7991693.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "82% Match"
        },
        {
            title: "The Lighthouse",
            image: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=300&h=450&fit=crop",
            rating: "86% Match"
        }
    ]
};

// Hero banner data
const heroBanners = [
    {
        title: "Stranger Things",
        description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
        image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
    },
    {
        title: "The Crown",
        description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
        image: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
    },
    {
        title: "Breaking Bad",
        description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
        image: "https://images.pexels.com/photos/7991693/pexels-photo-7991693.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
    },
    {
        title: "The Witcher",
        description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
        image: "https://images.pexels.com/photos/7991650/pexels-photo-7991650.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
    }
];

let currentHeroBanner = 0;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    loadMovieRows();
    initHeroBanner();
    initSearch();
});

// Navbar functionality
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Load movie rows
function loadMovieRows() {
    Object.keys(movieData).forEach(category => {
        const container = document.getElementById(category);
        if (container) {
            container.innerHTML = '';
            
            movieData[category].forEach(movie => {
                const movieItem = createMovieItem(movie);
                container.appendChild(movieItem);
            });
        }
    });
}

// Create movie item element
function createMovieItem(movie) {
    const movieItem = document.createElement('div');
    movieItem.className = 'movie-item';
    
    movieItem.innerHTML = `
        <img src="${movie.image}" alt="${movie.title}" loading="lazy">
        <div class="movie-info">
            <div class="movie-title">${movie.title}</div>
            <div class="movie-rating">${movie.rating}</div>
        </div>
    `;
    
    // Add click event
    movieItem.addEventListener('click', function() {
        showMovieDetails(movie);
    });
    
    return movieItem;
}

// Show movie details (placeholder functionality)
function showMovieDetails(movie) {
    alert(`Playing: ${movie.title}\nRating: ${movie.rating}`);
    // In a real app, this would open a modal or navigate to a details page
}

// Scroll movie rows
function scrollRow(category, direction) {
    const container = document.getElementById(category);
    if (!container) return;
    
    const scrollAmount = 200 * 3; // Scroll by 3 movie widths
    const currentScrollLeft = container.scrollLeft;
    const newScrollLeft = currentScrollLeft + (scrollAmount * direction);
    
    container.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
    });
}

// Hero banner functionality
function initHeroBanner() {
    updateHeroBanner();
    
    // Auto-rotate hero banners every 10 seconds
    setInterval(function() {
        currentHeroBanner = (currentHeroBanner + 1) % heroBanners.length;
        updateHeroBanner();
    }, 10000);
}

function updateHeroBanner() {
    const banner = heroBanners[currentHeroBanner];
    const heroImage = document.getElementById('hero-image');
    const heroTitle = document.getElementById('hero-title');
    const heroDescription = document.getElementById('hero-description');
    
    if (heroImage && heroTitle && heroDescription) {
        // Fade out
        heroImage.style.opacity = '0';
        heroTitle.style.opacity = '0';
        heroDescription.style.opacity = '0';
        
        setTimeout(function() {
            // Update content
            heroImage.src = banner.image;
            heroTitle.textContent = banner.title;
            heroDescription.textContent = banner.description;
            
            // Fade in
            heroImage.style.opacity = '1';
            heroTitle.style.opacity = '1';
            heroDescription.style.opacity = '1';
        }, 300);
    }
}

// Touch/swipe support for mobile
let isDown = false;
let startX;
let scrollLeft;

document.querySelectorAll('.movie-list').forEach(slider => {
    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('active');
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
        e.preventDefault();
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
    });
});

// Optimize image loading
function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const image = entry.target;
                    image.src = image.dataset.src || image.src;
                    image.classList.remove('loading');
                    imageObserver.unobserve(image);
                }
            });
        });
        
        images.forEach(function(image) {
            imageObserver.observe(image);
        });
    }
}

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    const activeElement = document.activeElement;
    
    if (activeElement.classList.contains('movie-item')) {
        let nextElement;
        
        switch(e.key) {
            case 'ArrowRight':
                nextElement = activeElement.nextElementSibling;
                break;
            case 'ArrowLeft':
                nextElement = activeElement.previousElementSibling;
                break;
            case 'Enter':
            case ' ':
                activeElement.click();
                e.preventDefault();
                break;
        }
        
        if (nextElement) {
            nextElement.focus();
            e.preventDefault();
        }
    }
});

// Performance optimization - debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = function() {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced scroll handler
const debouncedScrollHandler = debounce(function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, 10);

// Replace the original scroll event listener
window.removeEventListener('scroll', initNavbar);
window.addEventListener('scroll', debouncedScrollHandler);

// Add smooth scrolling to navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize lazy loading
lazyLoadImages();
// Search functionality
function initSearch() {
    const searchIcon = document.querySelector('.search-icon');
    const searchContainer = document.getElementById('searchContainer');
    const searchInput = document.getElementById('searchInput');
    const searchClose = document.getElementById('searchClose');
    const searchResults = document.getElementById('searchResults');
    const searchResultsGrid = document.getElementById('searchResultsGrid');
    const noResults = document.getElementById('noResults');
    const mainContent = document.querySelector('.main-content');
    const hero = document.querySelector('.hero');
    
    let searchTimeout;
    
    // Show search input
    searchIcon.addEventListener('click', function() {
        searchContainer.classList.add('active');
        searchInput.focus();
    });
    
    // Hide search input
    searchClose.addEventListener('click', function() {
        closeSearch();
    });
    
    // Close search on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && searchContainer.classList.contains('active')) {
            closeSearch();
        }
    });
    
    // Search input handler with debouncing
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        
        if (query.length === 0) {
            hideSearchResults();
            return;
        }
        
        searchTimeout = setTimeout(() => {
            performSearch(query);
        }, 300);
    });
    
    function closeSearch() {
        searchContainer.classList.remove('active');
        searchInput.value = '';
        hideSearchResults();
    }
    
    function hideSearchResults() {
        searchResults.classList.remove('active');
        mainContent.style.display = 'block';
        hero.style.display = 'flex';
    }
    
    function showSearchResults() {
        searchResults.classList.add('active');
        mainContent.style.display = 'none';
        hero.style.display = 'none';
    }
    
    function performSearch(query) {
        const allMovies = [];
        
        // Collect all movies from different categories
        Object.keys(movieData).forEach(category => {
            movieData[category].forEach(movie => {
                allMovies.push({
                    ...movie,
                    category: category
                });
            });
        });
        
        // Filter movies based on search query
        const filteredMovies = allMovies.filter(movie => 
            movie.title.toLowerCase().includes(query.toLowerCase())
        );
        
        displaySearchResults(filteredMovies, query);
    }
    
    function displaySearchResults(movies, query) {
        showSearchResults();
        
        const resultsTitle = document.querySelector('.search-results-title');
        resultsTitle.textContent = `Search Results for "${query}"`;
        
        if (movies.length === 0) {
            searchResultsGrid.innerHTML = '';
            noResults.classList.add('active');
            return;
        }
        
        noResults.classList.remove('active');
        searchResultsGrid.innerHTML = '';
        
        movies.forEach(movie => {
            const resultItem = createSearchResultItem(movie);
            searchResultsGrid.appendChild(resultItem);
        });
    }
    
    function createSearchResultItem(movie) {
        const resultItem = document.createElement('div');
        resultItem.className = 'search-result-item';
        
        resultItem.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}" loading="lazy">
            <div class="search-result-info">
                <div class="search-result-title">${movie.title}</div>
                <div class="search-result-rating">${movie.rating}</div>
            </div>
        `;
        
        resultItem.addEventListener('click', function() {
            showMovieDetails(movie);
        });
        
        return resultItem;
    }
}