document.addEventListener('DOMContentLoaded', function() {
    const episodes = document.querySelectorAll('.episode');

    // Carregar favoritos do localStorage
    const savedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
    
    savedFavorites.forEach(episodeNum => {
        const episode = document.querySelector(`[data-episode="${episodeNum}"]`);
        if (episode) {
            episode.classList.add('favorite');
        }
    });

    // Adicionar evento de clique para cada episódio
    episodes.forEach(episode => {
        episode.addEventListener('click', function() {
            const episodeNum = this.getAttribute('data-episode');
            
            // Toggle da classe favorite
            this.classList.toggle('favorite');

            // Atualizar localStorage
            const updatedFavorites = Array.from(document.querySelectorAll('.episode.favorite'))
                .map(ep => ep.getAttribute('data-episode'));
            
            localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
        });
    });
});
