// MUESTRA LOS DEMAS INTEGRANTES //
const toggleTeamBtn = document.getElementById('toggleTeamBtn');
const teamExtra = document.getElementById('teamExtra');

if (toggleTeamBtn && teamExtra) {
    toggleTeamBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        teamExtra.classList.toggle('show');
        const btnText = this.querySelector('.btn-text');
        const icon = this.querySelector('i');

        if (teamExtra.classList.contains('show')) {
            btnText.textContent = 'Ver menos';
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        } else {
            btnText.textContent = 'Ver más';
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }
    });
}
// MUESTRA LAS DEMAS RESEÑOTAS //
const toggleReviewsBtn = document.getElementById('toggleReviewsBtn');
const reviewsExtra = document.getElementById('reviewsExtra');

if (toggleReviewsBtn && reviewsExtra) {
    toggleReviewsBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();

        reviewsExtra.classList.toggle('show');

        const btnText = this.querySelector('.btn-text');
        const icon = this.querySelector('i');

        if (reviewsExtra.classList.contains('show')) {
            btnText.textContent = 'Ver menos reseñas';
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        } else {
            btnText.textContent = 'Ver más reseñas';
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }
    });
}
// EXPANDE LAS RESEÑAS ÑEJEJE//
const reviewItems = document.querySelectorAll('.review-item');

reviewItems.forEach(function (item) {
    item.addEventListener('click', function (e) {

        if (e.target.closest('#toggleReviewsBtn')) return;

        const isExpanded = this.classList.contains('expanded');

        // Cierra todas las demás reseñas :D //
        reviewItems.forEach(function (otherItem) {
            if (otherItem !== item) {
                otherItem.classList.remove('expanded');
            }
        });

        if (!isExpanded) {
            this.classList.add('expanded');
        } else {
            this.classList.remove('expanded');
        }
    });
});

// miku que aparece en el carrusel :D //
const carousel = document.getElementById('cyberCarousel');
const sideCharacter = document.getElementById('floatingCharacter');

if (carousel && sideCharacter) {
    const updateSideCharacter = (index) => {
        sideCharacter.style.opacity = index === 0 ? '1' : '0';
        sideCharacter.style.pointerEvents = index === 0 ? 'auto' : 'none';
    };

    carousel.addEventListener('slide.bs.carousel', function (event) {
        updateSideCharacter(event.to);
    });

    const firstItemActive =
        document.querySelector('.carousel-item.active') ===
        document.querySelector('.carousel-item:first-child');

    updateSideCharacter(firstItemActive ? 0 : -1);
}

// ANIMACIONES //
(function () {
    // PIOJOS FLOTANTES AÑEÑE //
    function createParticles() {
        const oldContainer = document.querySelector('.cyber-particles');
        if (oldContainer) oldContainer.remove();

        const container = document.createElement('div');
        container.className = 'cyber-particles';
        document.body.appendChild(container);

        const numParticles = 80;
        for (let i = 0; i < numParticles; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = 8 + Math.random() * 10 + 's';
            particle.style.width = Math.random() * 4 + 1 + 'px';
            particle.style.height = particle.style.width;
            container.appendChild(particle);
        }
    }
    createParticles();

    // Para que los cuadros aparezcan con su brillito cuando bajas :D //
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.cyber-card, .team-member, .review-item').forEach(el => {
        revealObserver.observe(el);
    });

    // Efecto de cámara pedorra, como de video de los 2000//
    const carouselBg = document.querySelectorAll('.carousel-bg');
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        carouselBg.forEach(bg => {
            bg.style.transform = `translate(${mouseX * 15}px, ${mouseY * 8}px) scale(1.03)`;
        });
    });
    // Los piojos de la pantalla que se reacomoda al bajar//
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const grid = document.querySelector('.cyber-grid');
        if (grid) {
            grid.style.backgroundPosition = `0 ${scrollY * 0.1}px, ${scrollY * 0.2}px 0`;
        }
    });

    // La animasao chikita cuando salen los demas integrantes OuO //
    const teamExtra = document.getElementById('teamExtra');
    const toggleTeamBtn = document.getElementById('toggleTeamBtn');
    if (toggleTeamBtn && teamExtra) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    if (teamExtra.classList.contains('show')) {
                        const members = teamExtra.querySelectorAll('.team-member');
                        members.forEach((member, index) => {
                            member.style.transitionDelay = `${index * 0.1}s`;
                            member.classList.add('revealed');
                        });
                    } else {
                        const members = teamExtra.querySelectorAll('.team-member');
                        members.forEach(member => {
                            member.style.transitionDelay = '0s';
                            member.classList.remove('revealed');
                        });
                    }
                }
            });
        });
        observer.observe(teamExtra, { attributes: true });
    }

    // Revelado inicial para elementos que son visibles//
    setTimeout(() => {
        document.querySelectorAll('.cyber-card, .team-member, .review-item').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.8) {
                el.classList.add('revealed');
            }
        });
    }, 200);

    // Destellos en tarjetas asi bien chevere //
    document.querySelectorAll('.cyber-card').forEach(card => {
        setInterval(() => {
            if (Math.random() > 0.9) {
                const chip = document.createElement('div');
                chip.style.position = 'absolute';
                chip.style.top = Math.random() * 100 + '%';
                chip.style.left = Math.random() * 100 + '%';
                chip.style.width = '3px';
                chip.style.height = '3px';
                chip.style.background = 'var(--neon-cyan)';
                chip.style.borderRadius = '50%';
                chip.style.boxShadow = '0 0 15px var(--neon-cyan)';
                chip.style.animation = 'fadeOut 1.5s forwards';
                card.appendChild(chip);
                setTimeout(() => chip.remove(), 1500);
            }
        }, 500);
    });

    //Animación para que las partículas no se queden de metiches cuando ya no las necesitas//
    if (!document.querySelector('#fadeOutStyle')) {
        const styleFade = document.createElement('style');
        styleFade.id = 'fadeOutStyle';
        styleFade.innerHTML = `
            @keyframes fadeOut {
                0% { opacity: 1; transform: scale(1); }
                100% { opacity: 0; transform: scale(3); }
            }
        `;
        document.head.appendChild(styleFade);
    }
})();

//Apartado de privacidad y condiciones//
function cambiarTexto(tipo) {

    let caja = document.getElementById("texto");

    // animacion salida //

    caja.classList.add("texto-salida");

    setTimeout(() => {

        let contenido = "";

        if (tipo == 1) {
            contenido = `
            <h3>Aviso de Privacidad</h3>
            <h4>InoCode – Centro de Servicios Tecnológicos</h4>
            <p>
            En InoCode – Centro de Servicios Tecnológicos, nos comprometemos a proteger la privacidad y los datos personales de nuestros usuarios, clientes y visitantes de nuestra plataforma digital.
            El presente Aviso de Privacidad tiene como finalidad informar cómo se recopilan, utilizan, almacenan y protegen los datos personales proporcionados por los usuarios que utilizan nuestros servicios tecnológicos o nuestra plataforma web de gestión del centro de cómputo.
            </p>
            <h4>Datos personales que se recopilan</h4>
            <p>
            Para poder ofrecer nuestros servicios de manera eficiente, InoCode puede solicitar los siguientes datos personales:<br>
            • Nombre completo del usuario.<br>
            • Correo electrónico.<br>
            • Número de identificación o matrícula (en caso de estudiantes).<br>
            • Información de acceso al sistema (usuario y contraseña).<br>
            • Registro de uso de equipos de cómputo.<br>
            • Historial de servicios utilizados.<br>
            Estos datos serán recopilados únicamente con fines administrativos y operativos dentro del centro de cómputo.
            </p>
            <h4>Finalidad del uso de los datos</h4>
            <p>
            Los datos personales recopilados serán utilizados para:<br>
            • Registrar usuarios dentro del sistema del centro de cómputo.<br>
            • Controlar el acceso a los equipos y servicios tecnológicos.<br>
            • Administrar el uso del sistema web de gestión.<br>
            • Generar reportes de uso del centro de cómputo.<br>
            • Mejorar la calidad de los servicios tecnológicos ofrecidos.<br>
            • Garantizar la seguridad y correcto funcionamiento de la plataforma.
            </p>
            <h4>Protección de la información</h4>
            <p>
            InoCode implementa medidas de seguridad técnicas y administrativas para proteger la información de los usuarios, tales como:<br>
            • Sistemas de autenticación de usuarios.<br>
            • Protección de bases de datos.<br>
            • Control de accesos administrativos.<br>
            • Respaldo periódico de la información.<br>
            • Estas medidas tienen como objetivo prevenir el acceso no autorizado, la pérdida o el uso indebido de los datos personales.
            </p>
            <h4>Derechos de los usuarios</h4>
            <p>
            Los usuarios tienen derecho a: <br>
            • Acceder a sus datos personales. <br>
            • Solicitar la corrección de información incorrecta.<br>
            • Solicitar la eliminación de sus datos cuando sea necesario.<br>
            • Conocer cómo se utilizan sus datos dentro del sistema.<br>
            Para ejercer estos derechos, los usuarios pueden solicitar información directamente con la administración del centro de cómputo.
            </p>
            <h4>Cambios en el aviso de privacidad</h4>
            <p>
            InoCode se reserva el derecho de realizar modificaciones al presente aviso de privacidad cuando sea necesario para mejorar los servicios o cumplir con nuevas disposiciones legales.
            </p>
            `;
        }

        if (tipo == 2) {
            contenido = `
            <h3>Términos y Condiciones de Uso</h3>
            <h4>Plataforma Web InoCode</h4>
            <p>
            Los presentes Términos y Condiciones regulan el uso de la plataforma web desarrollada para la gestión integral del centro de cómputo InoCode.<br>
            Al utilizar el sistema o acceder a los servicios ofrecidos, el usuario acepta cumplir con las normas establecidas en este documento.
            </p>
            <h4>Uso de la plataforma</h4>
            <p>
            La plataforma web de InoCode fue diseñada para facilitar la administración de los recursos tecnológicos del centro de cómputo, incluyendo:<br>
            • Gestión de usuarios.<br>
            • Control de equipos.<br>
            • Registro de servicios.<br>
            • Administración de inventarios.<br>
            • Generación de reportes administrativos.<br>
            El sistema debe utilizarse exclusivamente con fines educativos, administrativos o tecnológicos autorizados.
            </p>
            <h4>Responsabilidades del usuario</h4>
            <p>
            Los usuarios del sistema se comprometen a:<br>
            • Utilizar la plataforma de forma responsable.<br>
            • No compartir sus credenciales de acceso con otras personas.<br>
            • No intentar modificar, alterar o dañar el sistema.<br>
            • Respetar las normas del centro de cómputo.<br>
            Cualquier uso indebido del sistema puede resultar en la suspensión del acceso al servicio.
            </p>
            <h4>Uso adecuado de los equipos</h4>
            <p>
            Los equipos del centro de cómputo deben utilizarse únicamente para actividades permitidas, tales como:<br>
            • Investigación académica.<br>
            • Desarrollo de proyectos.<br>
            • Uso de software autorizado.<br>
            • Actividades educativas.<br>
            No está permitido utilizar los equipos para actividades ilegales, instalación de software no autorizado o manipulación del sistema.
            </p>
            <h4>Propiedad intelectual</h4>
            <p>
            El sistema web desarrollado para la administración del centro de cómputo es propiedad del proyecto académico InoCode.<br>
            El software, diseño, código y materiales digitales están protegidos bajo normas básicas de derechos de autor, por lo que no se permite su copia, distribución o modificación sin autorización.
            </p>
            <h4>Limitación de responsabilidades</h4>
            <p>
            InoCode no se hace responsable por:<br>
            • Pérdida de información causada por uso indebido del sistema.<br>
            • Daños ocasionados por manipulación incorrecta de los equipos.<br>
            • Uso inadecuado de los servicios por parte de los usuarios.
            </p>`;
        }

        if (tipo == 3) {
            contenido = `
            <h3>Reglamento Interno del Centro de Cómputo</h3>
            <h4>Normas de Uso – InoCode</h4>
            <p>
            El siguiente reglamento tiene como finalidad garantizar el correcto funcionamiento del centro de cómputo y el uso responsable de los recursos tecnológicos.
            </p>
            <h4>Normas generales</h4>
            <p>
            1. Los usuarios deberán registrarse en el sistema antes de utilizar los equipos.<br>
            2. Cada usuario es responsable del uso que haga del equipo asignado.<br>
            3. Se debe mantener respeto hacia otros usuarios del centro de cómputo.<br>
            4. Está prohibido consumir alimentos o bebidas cerca de los equipos.
            </p>
            <h4>Uso de los equipos</h4>
            <p>
            1. Los equipos deben utilizarse únicamente para fines educativos o tecnológicos.<br>
            2. No está permitido instalar software sin autorización.<br>
            3. No se debe modificar la configuración del sistema operativo.<br>
            4. Los usuarios deben cerrar sesión al terminar su uso.
            </p>
            <h4>Seguridad del sistema</h4>
            <p>
            1. Las contraseñas son personales e intransferibles.<br>
            2. No se debe intentar acceder a cuentas de otros usuarios.<br>
            3. Está prohibido alterar el funcionamiento del sistema web.<br>
            4. Cualquier problema técnico debe reportarse al administrador.
            </p>
            <h4>Cuidado del equipo</h4>
            <p>
            1. Los usuarios deben utilizar los equipos con responsabilidad.<br>
            2. Cualquier daño o falla debe reportarse inmediatamente.<br>
            3. No se permite desconectar cables o dispositivos sin autorización.
            </p>
            <h4>Sanciones</h4>
            <p>
            El incumplimiento del reglamento puede ocasionar:<br>
            • Suspensión temporal del acceso al centro de cómputo.<br>
            • Cancelación del acceso al sistema.<br>
            • Reporte a la administración del centro.
            </p>`;
        }

        if (tipo == 4) {
            contenido = `
            <h3>Cumplimiento de Normativas Digitales</h3>
            <p>
            El sistema desarrollado por InoCode considera principios básicos de cumplimiento legal digital, incluyendo: <br>
            • Protección de datos personales.<br>
            • Uso responsable de información digital.<br>
            • Respeto a derechos de autor de software.<br>
            • Seguridad básica en el manejo de información.<br>
            Estas normas permiten que el sistema funcione dentro de un marco responsable y ético en el uso de tecnologías de la información.
            </p>`;
        }

        caja.innerHTML = contenido;

        // animacion entrada //

        caja.classList.remove("texto-salida");
        caja.classList.add("texto-entrada");

        setTimeout(() => {
            caja.classList.remove("texto-entrada");
        }, 400);

    }, 200);

}

//contactanos muejujfejrfewñkjsaldkfjakljfddlasjkfjskl me falta money :[//
document.getElementById("contactForm").addEventListener("submit", function (e) {

    let check = document.getElementById("termsCheck");

    if (!check.checked) {
        e.preventDefault();
        alert("Debes aceptar las condiciones para enviar el mensaje.");
    }

});