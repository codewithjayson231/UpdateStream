document.addEventListener('DOMContentLoaded', function() {
    const newsGrid = document.getElementById('newsGrid');
    if (!newsGrid || !window.UpdateStream) return;
    
    const articles = window.UpdateStream.newsData;
    newsGrid.innerHTML = articles.map(article => `
        <article class="news-card" onclick="location.href='../article/${article.slug}.html'">
            <div class="news-card-meta">
                <span class="news-card-tag">${article.category}</span>
                <span class="news-card-date">${window.UpdateStream.formatDate(article.date)}</span>
            </div>
            <h3 class="news-card-title">${article.title}</h3>
            <p class="news-card-excerpt">${article.excerpt}</p>
            <div class="news-card-footer">
                <span class="read-more">Read More →</span>
            </div>
        </article>
    `).join('');
});
