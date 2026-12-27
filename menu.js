document.addEventListener("DOMContentLoaded", () => {
    // 1. Jouw pagina's (pas hier eenvoudig aan)
    const menuItems = [
        { naam: "Lentetellen", url: "index.html" },
        { naam: "Maanfase", url: "maan.html" },
        { naam: "Mars", url: "mars.html" },
        { naam: "Zon Vergelijking", url: "zon_vergelijking.html" },
        { naam: "Sterrenhemel", url: "sterrenhemel.html" },
    ];

    const huidigePagina = window.location.pathname.split("/").pop() || "index.html";

    // 2. Minimale, zelfstandige CSS voor het transparante menu
    const style = document.createElement("style");
    style.textContent = `
        #lw-hamburger {
            position: fixed;
            top: 20px;
            right: 24px;
            z-index: 1000;
            background: transparent;
            border: none;
            cursor: pointer;
            padding: 8px;
            display: flex;
            flex-direction: column;
            gap: 5px;
            mix-blend-mode: difference; /* Automatically inverts against any background */
            transition: opacity 0.2s ease;
        }
        #lw-hamburger:hover {
            opacity: 0.7;
        }
        #lw-hamburger span {
            display: block;
            width: 26px;
            height: 2px;
            background-color: rgba(255, 255, 255, 0.85);
            border-radius: 2px;
            transition: transform 0.25s ease, opacity 0.25s ease;
        }
        /* Animatie naar kruisje (X) wanneer open */
        #lw-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        #lw-hamburger.open span:nth-child(2) { opacity: 0; }
        #lw-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        #lw-dropdown {
            position: fixed;
            top: 64px;
            right: 24px;
            z-index: 999;
            background: rgba(15, 23, 42, 0.75);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 12px;
            padding: 8px;
            min-width: 160px;
            display: none;
            flex-direction: column;
            gap: 4px;
        }
        #lw-dropdown.open {
            display: flex;
        }
        #lw-dropdown a {
            color: rgba(255, 255, 255, 0.75);
            text-decoration: none;
            font-family: system-ui, -apple-system, sans-serif;
            font-size: 15px;
            padding: 10px 14px;
            border-radius: 8px;
            transition: background 0.2s, color 0.2s;
        }
        #lw-dropdown a:hover {
            background: rgba(255, 255, 255, 0.1);
            color: #ffffff;
        }
        #lw-dropdown a.actief {
            color: #ffffff;
            font-weight: 600;
            background: rgba(255, 255, 255, 0.12);
        }
    `;
    document.head.appendChild(style);

    // 3. Genereer de links
    const linksHTML = menuItems.map(item => {
        const actiefClass = huidigePagina === item.url ? 'class="actief"' : '';
        return `<a href="${item.url}" ${actiefClass}>${item.naam}</a>`;
    }).join("");

    // 4. Voeg knop en uitklapmenu direct toe aan de pagina
    const menuContainer = document.createElement("div");
    menuContainer.innerHTML = `
        <button id="lw-hamburger" aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
        </button>
        <nav id="lw-dropdown">${linksHTML}</nav>
    `;
    document.body.appendChild(menuContainer);

    // 5. Openen / sluiten bij klikken
    const btn = document.getElementById("lw-hamburger");
    const dropdown = document.getElementById("lw-dropdown");

    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        btn.classList.toggle("open");
        dropdown.classList.toggle("open");
    });

    // Sluit menu als je ergens anders op de pagina klikt
    document.addEventListener("click", () => {
        btn.classList.remove("open");
        dropdown.classList.remove("open");
    });
});