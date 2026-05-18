const formationsData = {
    nivelacion: {
        id: "nivelacion",
        title: "Nivelación",
        icon: "🌱",
        description: "Ideal para quienes están dando sus primeros pasos en tecnología o se encuentran en transición de carrera. Construye una base sólida para los próximos desafíos.",
        courses: [
            "Introducción a la Lógica de Programación",
            "Fundamentos del Desarrollo Web",
            "Primeros pasos en la Nube"
        ]
    },
    ia_generativa: {
        id: "ia_generativa",
        title: "Desarrollo y Orquestación con IA Generativa",
        icon: "🧠",
        description: "Aprende a integrar herramientas como ChatGPT, Gemini y Claude en tu flujo de trabajo para optimizar el desarrollo de código.",
        courses: [
            "IA para Desarrolladores: Desarrollando Códigos con ChatGPT, Grok, Claude y Gemini",
            "Gemini y Python: Orquestando LLMs con LangChain",
            "Inteligencia Artificial: Preparación para el Mercado"
        ]
    },
    agentes_automatizacion: {
        id: "agentes_automatizacion",
        title: "Ingeniería de Agentes y Automatización con IA",
        icon: "🤖",
        description: "Crea agentes autónomos y automatiza flujos de trabajo complejos integrando diversas herramientas e IA.",
        courses: [
            "Flash Skills: Agentes de IA con LangGraph",
            "LangGraph: Orquestación de Agentes Múltiples",
            "Flash Skills: n8n - Crea automatizaciones inteligentes",
            "n8n para devs: Construyendo workflows inteligentes"
        ]
    },
    datos_rag: {
        id: "datos_rag",
        title: "Inteligencia de Datos y RAG Avanzado",
        icon: "📊",
        description: "Domina el manejo de datos, embeddings y crea sistemas de Retrieval-Augmented Generation (RAG).",
        courses: [
            "Flash Skills: RAG y Agentes de IA",
            "LangChain: Técnicas Avanzadas de RAG",
            "LangChain: Automatizando el análisis de datos"
        ]
    },
    oracle_cloud: {
        id: "oracle_cloud",
        title: "Oracle Cloud Infrastructure",
        icon: "☁️",
        description: "Despliega aplicaciones dinámicas, configura servidores y bases de datos en la infraestructura de Oracle Cloud.",
        courses: [
            "OCI: Implementación de una aplicación en la nube",
            "OCI: Base de Datos e Infraestructura como Código"
        ]
    }
};

const profilesData = {
    principiante: {
        path: ["nivelacion", "ia_generativa", "agentes_automatizacion"]
    },
    backend: {
        path: ["ia_generativa", "agentes_automatizacion", "oracle_cloud"]
    },
    datos: {
        path: ["ia_generativa", "datos_rag", "agentes_automatizacion"]
    },
    frontend: {
        path: ["ia_generativa", "agentes_automatizacion", "oracle_cloud"]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    renderFormationsGrid();
    setupProfileSelector();
    renderPath('principiante'); // Default selection on load
});

function renderFormationsGrid() {
    const grid = document.querySelector('.formations-grid');
    grid.innerHTML = '';

    Object.values(formationsData).forEach(formation => {
        const coursesHtml = formation.courses.map(c => `<li>${c}</li>`).join('');
        
        const card = document.createElement('div');
        card.className = 'formation-card';
        card.innerHTML = `
            <div class="formation-icon">${formation.icon}</div>
            <h3>${formation.title}</h3>
            <p>${formation.description}</p>
            <ul class="course-list">
                ${coursesHtml}
            </ul>
        `;
        grid.appendChild(card);
    });
}

function setupProfileSelector() {
    const buttons = document.querySelectorAll('.profile-btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active class from all buttons
            buttons.forEach(b => b.classList.remove('active'));
            // Add active class to the clicked button
            e.target.classList.add('active');
            
            // Render the specific path
            const profileKey = e.target.getAttribute('data-profile');
            renderPath(profileKey);
        });
    });
}

function renderPath(profileKey) {
    const timeline = document.getElementById('path-timeline');
    timeline.innerHTML = '';
    
    const pathKeys = profilesData[profileKey].path;
    
    pathKeys.forEach((key, index) => {
        const formation = formationsData[key];
        const stepHtml = `
            <div class="timeline-step" style="animation-delay: ${index * 0.15}s">
                <div class="step-indicator">${index + 1}</div>
                <div class="step-content">
                    <h3>${formation.icon} ${formation.title}</h3>
                    <p>${formation.description}</p>
                    <ul class="course-list">
                        ${formation.courses.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        
        timeline.insertAdjacentHTML('beforeend', stepHtml);
    });
}
