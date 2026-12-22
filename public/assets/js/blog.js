const postsGrid = document.getElementById('posts-grid');

async function bloglariListele() {
    const response = await fetch('/api/blogs');
    const posts = await response.json();

    postsGrid.innerHTML = '';

    if (posts.length === 0) {
        postsGrid.innerHTML = '<p class="blog-summary">Henüz blog yazısı eklenmedi.</p>';
        return;
    }

    // https://getbootstrap.com/docs/6.0/components/card/
    // https://getbootstrap.com/docs/6.0/components/collapse/
    posts.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'post';

        postCard.innerHTML = `
            <div class="card blog-card">
                <div class="card-body">
                    <h4 class="card-title">${post.baslik}</h4>

                    <div class="collapse" id="post-${post.id}">
                        <hr class="blog-divider">
                        <p class="card-text blog-content">${post.icerik}</p>
                    </div>

                    <button class="btn btn-sm blog-toggle-btn"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#post-${post.id}">
                        Devamını Oku
                    </button>
                </div>
            </div>
        `;

        postsGrid.appendChild(postCard);
    });
}

bloglariListele();