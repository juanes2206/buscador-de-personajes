// Base de datos de personajes shoujo
const characters = [
    {
        id: 1,
        name: "Yukari Hayasaka",
        anime: "Paradise Kiss",
        role: "Protagonista",
        popularity: 95,
        description: "Estudiante modelo que descubre su pasión por el diseño de modas cuando conoce al grupo Paradise Kiss.",
        icon: "👗",
        color: "var(--gradient-pink)",
        tags: ["Moda", "Romance", "Diseño"]
    },
    {
        id: 2,
        name: "George Koizumi",
        anime: "Paradise Kiss",
        role: "Secundario",
        popularity: 88,
        description: "Talentoso diseñador y líder del grupo Paradise Kiss. Con una personalidad intensa y apasionada.",
        icon: "🎨",
        color: "var(--gradient-mint)",
        tags: ["Diseñador", "Líder", "Apasionado"]
    },
    {
        id: 3,
        name: "Miracle Yang",
        anime: "Paradise Kiss",
        role: "Secundario",
        popularity: 82,
        description: "Estilista con un gusto único y extravagante. Siempre innovando en el mundo de la moda.",
        icon: "💇‍♀️",
        color: "var(--gradient-peach)",
        tags: ["Estilista", "Innovador", "Extravagante"]
    },
    {
        id: 4,
        name: "Nanami Momozono",
        anime: "Kamisama Kiss",
        role: "Protagonista",
        popularity: 92,
        description: "Joven que se convierte en diosa terrestre después de heredar un santuario. Dulce y determinada.",
        icon: "🌸",
        color: "var(--gradient-lavender)",
        tags: ["Diosa", "Dulce", "Determinada"]
    },
    {
        id: 5,
        name: "Tomoe",
        anime: "Kamisama Kiss",
        role: "Secundario",
        popularity: 96,
        description: "Poderoso y orgulloso zorro familiar de Nanami. Protector y misterioso.",
        icon: "🦊",
        color: "var(--gradient-pink)",
        tags: ["Zorro", "Protector", "Misterioso"]
    },
    {
        id: 6,
        name: "Mizuki",
        anime: "Kamisama Kiss",
        role: "Secundario",
        popularity: 85,
        description: "Serpiente que se enamora de Nanami. Amable y siempre dispuesto a ayudar.",
        icon: "🐍",
        color: "var(--gradient-mint)",
        tags: ["Serpiente", "Amable", "Ayudante"]
    },
    {
        id: 7,
        name: "Nana Osaki",
        anime: "Nana",
        role: "Protagonista",
        popularity: 98,
        description: "Vocalista de la banda Black Stones. Fuerte, independiente y apasionada por la música.",
        icon: "🎤",
        color: "var(--gradient-purple)",
        tags: ["Cantante", "Fuerte", "Independiente"]
    },
    {
        id: 8,
        name: "Nana Komatsu",
        anime: "Nana",
        role: "Protagonista",
        popularity: 90,
        description: "Joven que busca el amor verdadero en Tokio. Dulce, dependiente y soñadora.",
        icon: "💕",
        color: "var(--gradient-pink)",
        tags: ["Soñadora", "Dulce", "Romántica"]
    },
    {
        id: 9,
        name: "Ren Honjo",
        anime: "Nana",
        role: "Secundario",
        popularity: 89,
        description: "Guitarrista de Trapnest y ex novio de Nana Osaki. Talentoso y complicado.",
        icon: "🎸",
        color: "var(--gradient-gold)",
        tags: ["Guitarrista", "Talentoso", "Complicado"]
    },
    {
        id: 10,
        name: "Shinichi Okazaki",
        anime: "Nana",
        role: "Secundario",
        popularity: 84,
        description: "Bajista de Black Stones. Joven y talentoso músico con un pasado difícil.",
        icon: "🎸",
        color: "var(--gradient-blue)",
        tags: ["Bajista", "Joven", "Talentoso"]
    },
    {
        id: 11,
        name: "Takumi Ichinose",
        anime: "Nana",
        role: "Secundario",
        popularity: 87,
        description: "Líder y compositor de Trapnest. Ambicioso y con una personalidad dominante.",
        icon: "🎹",
        color: "var(--gradient-silver)",
        tags: ["Compositor", "Líder", "Ambicioso"]
    },
    {
        id: 12,
        name: "Tohru Honda",
        anime: "Fruits Basket",
        role: "Protagonista",
        popularity: 97,
        description: "Joven optimista que descubre el secreto de la familia Sohma. Amable y resiliente.",
        icon: "🍙",
        color: "var(--gradient-orange)",
        tags: ["Optimista", "Amable", "Resiliente"]
    },
    {
        id: 13,
        name: "Yuki Sohma",
        anime: "Fruits Basket",
        role: "Secundario",
        popularity: 94,
        description: "El príncipe de la escuela, transforma en rata del zodiaco. Elegante y reservado.",
        icon: "🐀",
        color: "var(--gradient-lavender)",
        tags: ["Príncipe", "Elegante", "Reservado"]
    },
    {
        id: 14,
        name: "Kyo Sohma",
        anime: "Fruits Basket",
        role: "Secundario",
        popularity: 96,
        description: "Transforma en gato, el paria del zodiaco. De carácter fuerte pero bondadoso.",
        icon: "🐈",
        color: "var(--gradient-red)",
        tags: ["Fuerte", "Bondadoso", "Gato"]
    }
];

// Funciones para manipular la base de datos
const characterDB = {
    // Obtener todos los personajes
    getAllCharacters: function() {
        return characters;
    },

    // Obtener personaje por ID
    getCharacterById: function(id) {
        return characters.find(char => char.id === id);
    },

    // Obtener personajes por anime
    getCharactersByAnime: function(animeName) {
        return characters.filter(char => char.anime === animeName);
    },

    // Obtener personajes por rol
    getCharactersByRole: function(role) {
        return characters.filter(char => char.role === role);
    },

    // Obtener personajes populares (popularity > 90)
    getPopularCharacters: function() {
        return characters.filter(char => char.popularity > 90);
    },

    // Buscar personajes por nombre
    searchCharacters: function(searchTerm) {
        const term = searchTerm.toLowerCase();
        return characters.filter(char => 
            char.name.toLowerCase().includes(term) ||
            char.anime.toLowerCase().includes(term) ||
            char.tags.some(tag => tag.toLowerCase().includes(term))
        );
    },

    // Obtener personajes por tag
    getCharactersByTag: function(tag) {
        return characters.filter(char => 
            char.tags.includes(tag)
        );
    },

    // Obtener todos los animes únicos
    getAllAnimes: function() {
        return [...new Set(characters.map(char => char.anime))];
    },

    // Obtener todos los tags únicos
    getAllTags: function() {
        const allTags = characters.flatMap(char => char.tags);
        return [...new Set(allTags)];
    },

    // Obtener personajes ordenados por popularidad
    getCharactersSortedByPopularity: function(descending = true) {
        return [...characters].sort((a, b) => 
            descending ? b.popularity - a.popularity : a.popularity - b.popularity
        );
    }
};

// Ejemplo de uso:
console.log("Todos los personajes:", characterDB.getAllCharacters());
console.log("Personajes de Nana:", characterDB.getCharactersByAnime("Nana"));
console.log("Personajes populares:", characterDB.getPopularCharacters());
console.log("Búsqueda 'Nana':", characterDB.searchCharacters("Nana"));

// Exportar para uso en otros módulos (si es necesario)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { characters, characterDB };
}