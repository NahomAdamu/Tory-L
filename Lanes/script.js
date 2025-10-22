// Switch Spotify embed on album click
document.querySelectorAll('.album').forEach(album => {
    album.addEventListener('click', function(e) {
        const spotifyId = this.getAttribute('data-spotify');
        if (spotifyId) {
            const embed = document.getElementById('spotify-embed');
            if (embed) {
                embed.src = `https://open.spotify.com/embed/album/${spotifyId}?utm_source=generator`;
            }
        }
    });
});
// Album popup toggle with outside click to close
document.querySelectorAll('.album').forEach(album => {
    const cover = album.querySelector('.album-cover');
    const popup = album.querySelector('.popup');

    cover.addEventListener('click', (e) => {
        e.stopPropagation();
        // Hide all other popups first
        document.querySelectorAll('.popup').forEach(p => {
            if(p !== popup) p.style.display = 'none';
        });
        // Toggle this popup
        popup.style.display = popup.style.display === 'block' ? 'none' : 'block';
    });
});
// Hide popup when clicking outside
document.addEventListener('click', () => {
    document.querySelectorAll('.popup').forEach(p => {
        p.style.display = 'none';
    });
});
// Inline bio panel toggle (under photo)
const toryPhoto = document.getElementById('tory-photo');
const bioPanel = document.getElementById('bio-panel');
if (toryPhoto && bioPanel) {
    let lastFocused = null;

    function openPanel() {
        lastFocused = document.activeElement;
        bioPanel.setAttribute('aria-hidden', 'false');
        toryPhoto.setAttribute('aria-expanded', 'true');
        // move focus to the panel heading
        const heading = bioPanel.querySelector('h3');
        if (heading) heading.focus({preventScroll: true});
        document.addEventListener('keydown', onKeyDown);
    }

    function closePanel() {
        bioPanel.setAttribute('aria-hidden', 'true');
        toryPhoto.setAttribute('aria-expanded', 'false');
        if (lastFocused) lastFocused.focus();
        document.removeEventListener('keydown', onKeyDown);
    }

    function togglePanel() {
        const isHidden = bioPanel.getAttribute('aria-hidden') === 'true';
        if (isHidden) openPanel(); else closePanel();
    }

    function onKeyDown(e) {
        if (e.key === 'Escape') closePanel();
    }

    toryPhoto.addEventListener('click', (e) => { e.stopPropagation(); togglePanel(); });
    toryPhoto.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); togglePanel(); }
    });

    // close when clicking outside the photo or panel
    document.addEventListener('click', (e) => {
        const target = e.target;
        if (!bioPanel.contains(target) && target !== toryPhoto) {
            closePanel();
        }
    });
}
  
