// Article Data
const articlesData = [
    {
        id: "css-architecture",
        title: "Mastering Modern CSS Architecture in 2026",
        excerpt: "A comprehensive guide to structuring your CSS for large-scale applications without relying on heavy frameworks.",
        category: "Development",
        date: "Apr 15, 2026",
        readTime: "8 min read",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop",
        body: `
            <p>As web applications continue to grow in complexity, the way we structure our CSS has become more critical than ever. In 2026, we've moved past the era of massive, monolithic stylesheets and overly complex utility-first frameworks. The modern approach is about balance, utilizing native CSS features that were once considered bleeding-edge.</p>
            <h2>The Power of CSS Variables</h2>
            <p>Custom properties, or CSS variables, are the cornerstone of any modern CSS architecture. They allow us to define our design tokens—colors, typography, spacing—in a single place and propagate them throughout the application. This makes theming, particularly dark mode implementation, a breeze.</p>
            <blockquote>"The shift from preprocessor variables to native CSS variables completely revolutionized how we approach dynamic theming."</blockquote>
            <h2>Native Nesting is Here</h2>
            <p>Gone are the days when we strictly needed Sass or Less just to nest our selectors. With native CSS nesting widely supported across all modern browsers, we can write cleaner, more maintainable code directly in our \`.css\` files.</p>
            <h2>Container Queries: Beyond the Viewport</h2>
            <p>Perhaps the most significant shift in recent years is the widespread adoption of container queries. Instead of styling components based on the size of the entire viewport, we can now style them based on the size of their containing element. This makes components truly modular and portable.</p>
            <p>By combining these modern native features—variables, nesting, and container queries—developers can build robust, scalable architectures without the bloat of heavy third-party frameworks. The future of CSS is native, and it's incredibly powerful.</p>
        `
    },
    {
        id: "color-psychology",
        title: "The Psychology of Color in UI Design",
        excerpt: "Understanding how color choices impact user behavior, conversions, and overall brand perception.",
        category: "Design",
        date: "Apr 12, 2026",
        readTime: "6 min read",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop",
        body: `
            <p>Color is one of the most powerful tools in a designer's toolkit. It can draw attention, set the mood, and even influence user decisions.</p>
            <h2>Understanding Warm and Cool Tones</h2>
            <p>Warm colors like red and orange are energetic and attention-grabbing, making them great for primary action buttons. Cool colors like blue and green are calming and trustworthy, perfect for backgrounds and informative content.</p>
            <blockquote>"Color is a power which directly influences the soul." — Wassily Kandinsky</blockquote>
            <p>Testing your color choices against actual user metrics is crucial to ensure you are eliciting the right emotions and actions from your audience.</p>
        `
    },
    {
        id: "startup-funding",
        title: "Startup Funding Strategies for the Web3 Era",
        excerpt: "Navigate the complex landscape of venture capital, tokenomics, and community-driven funding.",
        category: "Business",
        date: "Apr 08, 2026",
        readTime: "10 min read",
        image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop",
        body: `
            <p>Raising capital has changed dramatically with the advent of decentralized networks. Let's look at the modern ways startups are securing funding.</p>
            <h2>Token Generation Events</h2>
            <p>TGEs allow communities to directly support projects they believe in. However, they come with significant regulatory considerations.</p>
            <p>Traditional venture capital is still relevant, but modern founders are increasingly turning to hybrid models that mix equity and token allocations to balance long-term value and immediate community engagement.</p>
        `
    },
    {
        id: "zero-trust",
        title: "Zero Trust Architecture Explained",
        excerpt: "Why the perimeter-based security model is dead, and how to implement zero trust in your organization.",
        category: "Security",
        date: "Apr 05, 2026",
        readTime: "7 min read",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
        body: `
            <p>In modern enterprise networks, the concept of a trusted internal network is obsolete. Zero trust assumes breach and verifies every request.</p>
            <h2>Verify Everything</h2>
            <p>Identity and context are the new perimeter. Every user and device must prove who they are and that they are secure before accessing resources.</p>
            <p>Implementing Zero Trust requires strong multi-factor authentication, endpoint security posture checks, and granular access controls down to the application level.</p>
        `
    },
    {
        id: "prompt-engineering",
        title: "Prompt Engineering: The Skill of the Decade",
        excerpt: "Learn how to craft the perfect prompts to get exactly what you need from large language models.",
        category: "AI",
        date: "Apr 01, 2026",
        readTime: "5 min read",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop",
        body: `
            <p>As AI models become more integrated into our workflows, the ability to communicate with them effectively is crucial.</p>
            <h2>Context is King</h2>
            <p>Providing clear, unambiguous context and examples in your prompts leads to significantly better outputs.</p>
            <blockquote>"The hottest new programming language is English." — Andrej Karpathy</blockquote>
            <p>Mastering prompt engineering will allow you to automate complex tasks, generate code, and synthesize information at an unprecedented scale.</p>
        `
    },
    {
        id: "async-teams",
        title: "Building Asynchronous Engineering Teams",
        excerpt: "Best practices for managing remote teams across multiple time zones without losing productivity.",
        category: "Culture",
        date: "Mar 28, 2026",
        readTime: "9 min read",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop",
        body: `
            <p>Remote work requires a shift from synchronous meetings to asynchronous documentation and communication.</p>
            <h2>Writing Over Talking</h2>
            <p>When decisions and discussions are documented, anyone can catch up regardless of their time zone.</p>
            <p>Tools that support async workflows, like PR descriptions, design docs, and recorded screencasts, are essential for keeping distributed teams aligned and moving fast.</p>
        `
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
            
            // Animate hamburger spans
            const spans = hamburger.querySelectorAll('span');
            if (hamburger.classList.contains('active')) {
                spans[0].style.transform = 'translateY(7px) rotate(45deg)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // 2. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.background = 'rgba(15, 23, 42, 0.85)';
        }
    });

    // 3. Newsletter Form Submission Handling
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');
            const submitBtn = newsletterForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            if (emailInput.value) {
                submitBtn.textContent = 'Subscribed!';
                submitBtn.style.background = '#10b981'; // Success green
                submitBtn.style.color = '#fff';
                emailInput.value = '';

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.style.background = ''; 
                }, 3000);
            }
        });
    }

    // 4. Scroll Entrance Animations Setup
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 5. Data Mapping for Posts (Grid)
    const postsContainer = document.getElementById('posts-container');
    if (postsContainer) {
        articlesData.forEach((article, index) => {
            // Assign stagger delays based on the column position (1-3)
            const delayClass = `delay-${(index % 3 + 1) * 100}`;
            
            const articleHTML = `
                <article class="post-card slide-up ${delayClass}">
                    <div class="card-image">
                        <img src="${article.image}" alt="${article.category}">
                        <div class="category-badge">${article.category}</div>
                    </div>
                    <div class="card-content">
                        <div class="post-meta">
                            <span class="date">${article.date}</span>
                        </div>
                        <h3 class="card-title"><a href="article-detail.html?id=${article.id}">${article.title}</a></h3>
                        <p class="card-excerpt">${article.excerpt}</p>
                    </div>
                </article>
            `;
            postsContainer.insertAdjacentHTML('beforeend', articleHTML);
        });
    }

    // 6. Article Detail Rendering
    const articleTitleEl = document.getElementById('article-title');
    if (articleTitleEl) {
        const urlParams = new URLSearchParams(window.location.search);
        const articleId = urlParams.get('id');
        
        // Default to first article if no ID is found
        const article = articlesData.find(a => a.id === articleId) || articlesData[0];
        
        document.title = `${article.title} - NexusBlog`;
        articleTitleEl.textContent = article.title;
        document.getElementById('article-category').textContent = article.category;
        document.getElementById('article-date').textContent = article.date;
        document.getElementById('article-read-time').innerHTML = `&bull; ${article.readTime}`;
        
        const imageEl = document.getElementById('article-image');
        imageEl.src = article.image;
        imageEl.alt = article.title;
        
        document.getElementById('article-body').innerHTML = article.body;
    }

    // Observe all elements, including dynamically added ones
    document.querySelectorAll('.fade-in, .slide-up').forEach((el) => {
        observer.observe(el);
    });
});
