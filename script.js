document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 2. Love Counter (Real-time sejak tanggal jadian)
    const startDate = new Date('2024-02-14T00:00:00').getTime();

    function updateLoveCounter() {
        const now = new Date().getTime();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }

    updateLoveCounter();
    setInterval(updateLoveCounter, 1000);

    // 3. Filter Galeri Memories
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // 4. Buka / Tutup Surat Cinta
    const toggleLetterBtn = document.getElementById('toggle-letter-btn');
    const letterContent = document.getElementById('letter-content');

    toggleLetterBtn.addEventListener('click', () => {
        letterContent.classList.toggle('hidden');
        if (letterContent.classList.contains('hidden')) {
            toggleLetterBtn.innerHTML = '<i class="fa-solid fa-envelope"></i> Buka Surat Cinta';
        } else {
            toggleLetterBtn.innerHTML = '<i class="fa-solid fa-envelope-open"></i> Tutup Surat Cinta';
        }
    });

    // 5. Bucket List Interaktif
    const bucketForm = document.getElementById('bucket-form');
    const bucketInput = document.getElementById('bucket-input');
    const bucketList = document.getElementById('bucket-list');

    bucketList.addEventListener('change', (e) => {
        if (e.target.type === 'checkbox') {
            e.target.closest('li').classList.toggle('completed', e.target.checked);
        }
    });

    bucketForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = bucketInput.value.trim();
        if (!text) return;

        const li = document.createElement('li');
        li.innerHTML = `<label><input type="checkbox"> <span>${text}</span></label>`;
        bucketList.appendChild(li);
        bucketInput.value = '';
    });

    // 6. Contact / Love Notes
    const contactForm = document.getElementById('contact-form');
    const messagesBoard = document.getElementById('messages-board');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('sender-name').value.trim();
        const mood = document.getElementById('sender-mood').value;
        const message = document.getElementById('sender-message').value.trim();

        const noteCard = document.createElement('div');
        noteCard.classList.add('note-card');
        noteCard.innerHTML = `
            <div class="note-header">
                <strong>${name}</strong>
                <span>${mood}</span>
            </div>
            <p>"${message}"</p>
        `;

        messagesBoard.appendChild(noteCard);
        contactForm.reset();
    });
});