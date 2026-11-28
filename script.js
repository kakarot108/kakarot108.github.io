// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Change icon
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Mobile dropdown toggle
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
    dropdown.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            // Only prevent default if clicking the main dropdown link
            if (e.target.classList.contains('dropbtn') || e.target.parentElement.classList.contains('dropbtn')) {
                e.preventDefault();
                dropdown.classList.toggle('active');
                
                // Toggle the chevron icon direction
                const icon = dropdown.querySelector('.fa-chevron-down, .fa-chevron-up');
                if (icon) {
                    if (dropdown.classList.contains('active')) {
                        icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
                    } else {
                        icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
                    }
                }
            }
        }
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Only prevent default if it's not a dropdown toggle on mobile
        if(this.classList.contains('dropbtn') && window.innerWidth <= 768) {
            return;
        }

        e.preventDefault();
        
        // Close mobile menu if open
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }

        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
            window.scrollTo({
                 top: offsetPosition,
                 behavior: "smooth"
            });
        }
    });
});

// Academic & Career Journey Map
document.addEventListener('DOMContentLoaded', () => {
    const mapContainer = document.getElementById('career-map');
    if (!mapContainer || typeof L === 'undefined') return;

    const milestones = [
        {
            id: 1,
            period: '2016 – 2019',
            title: 'B.A. in Geography (Honours)',
            org: 'Kazi Nazrul University',
            city: 'Asansol',
            location: 'Asansol, West Bengal',
            coords: [23.6889, 86.9661],
            zoom: 8,
            details: 'Undergraduate honours degree in Geography (71.25%).'
        },
        {
            id: 2,
            period: '2019 – 2020',
            title: 'PG Diploma in Remote Sensing & GIS',
            org: 'Banaras Hindu University',
            city: 'Varanasi',
            location: 'Varanasi, Uttar Pradesh',
            coords: [25.2677, 82.9913],
            zoom: 8,
            details: 'GPA: 8.33/10. Dissertation on mangrove vegetation health and land surface temperature in the Sundarbans.'
        },
        {
            id: 3,
            period: '2020 – 2022',
            title: 'M.Sc. in Geoinformatics',
            org: 'Central University of Jharkhand',
            city: 'Ranchi',
            location: 'Brambe, Ranchi, Jharkhand',
            coords: [23.4375, 85.1517],
            zoom: 10,
            details: 'GPA: 9.21/10. Dissertation on multi-temporal satellite monitoring of tea plantations in Assam (1990–2022).'
        },
        {
            id: 4,
            period: '2022 – Present',
            title: 'Consultant & Former Manager, Climate Tech',
            org: 'CEED India',
            city: 'Ranchi',
            location: 'Ranchi, Jharkhand',
            coords: [23.3441, 85.3096],
            zoom: 10,
            details: 'Research Associate (2022–26), Senior Associate (2025–26), Manager (2026), and Consultant (2026–Present).'
        },
        {
            id: 5,
            period: '2025 – 2026',
            title: 'PG Diploma in Environmental Law & Policy',
            org: 'NLU Delhi & WWF-India (Online)',
            city: 'Ranchi',
            location: 'Ranchi, Jharkhand (Online)',
            coords: [23.3950, 85.3850],
            zoom: 10,
            details: 'Grade: O (Outstanding). Completed via distance mode while based in Ranchi.'
        },
        {
            id: 6,
            period: '2026 – 2029',
            title: 'Ph.D. in Urban Innovation & Sustainability',
            org: 'Asian Institute of Technology (AIT)',
            city: 'Pathum Thani',
            location: 'Pathum Thani, Thailand',
            coords: [14.0789, 100.6056],
            zoom: 7,
            details: 'Doctoral Researcher focusing on urban sustainability, climate resilience, and Earth observation.'
        }
    ];

    const lightLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: '&copy; Esri, OpenStreetMap',
        maxZoom: 19
    });

    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: '&copy; Esri, Maxar',
        maxZoom: 18
    });

    const map = L.map('career-map', {
        center: [21.5, 89.0],
        zoom: 5,
        layers: [lightLayer],
        scrollWheelZoom: false
    });

    L.control.layers(
        {
            'Map': lightLayer,
            'Satellite': satelliteLayer
        },
        null,
        { position: 'topright' }
    ).addTo(map);

    function syncClusterView() {
        const mapEl = document.getElementById('career-map');
        if (!mapEl) return;
        mapEl.classList.toggle('overview-zoom', map.getZoom() < 9);
    }
    map.on('zoomend', syncClusterView);

    function getCurvedPoints(start, end, segments = 32) {
        const lat1 = start[0], lng1 = start[1];
        const lat2 = end[0], lng2 = end[1];
        const midLat = (lat1 + lat2) / 2;
        const midLng = (lng1 + lng2) / 2;
        const dx = lng2 - lng1;
        const dy = lat2 - lat1;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const offset = dist * 0.15;
        const ctrlLat = midLat + (dx / (dist || 1)) * offset;
        const ctrlLng = midLng - (dy / (dist || 1)) * offset;

        const pts = [];
        for (let i = 0; i <= segments; i++) {
            const t = i / segments;
            const lat = (1 - t) * (1 - t) * lat1 + 2 * (1 - t) * t * ctrlLat + t * t * lat2;
            const lng = (1 - t) * (1 - t) * lng1 + 2 * (1 - t) * t * ctrlLng + t * t * lng2;
            pts.push([lat, lng]);
        }
        return pts;
    }

    const fullPathCoords = [];
    for (let i = 0; i < milestones.length - 1; i++) {
        fullPathCoords.push(...getCurvedPoints(milestones[i].coords, milestones[i + 1].coords));
    }

    L.polyline(fullPathCoords, {
        color: '#059669',
        weight: 2.5,
        opacity: 0.65,
        dashArray: '6, 6'
    }).addTo(map);

    const stepsContainer = document.getElementById('trajectory-steps');
    const markers = [];
    let currentIndex = milestones.length - 1;

    milestones.forEach((m, idx) => {
        const icon = L.divIcon({
            className: 'traj-marker-wrapper',
            html: `<div class="traj-pin" id="traj-pin-${idx}">${m.id}</div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14],
            popupAnchor: [0, -14]
        });

        const popupHtml = `
            <div class="traj-popup">
                <div class="traj-popup-period">${m.period} · ${m.location}</div>
                <h4>${m.title}</h4>
                <h5>${m.org}</h5>
                <p>${m.details}</p>
            </div>
        `;

        const marker = L.marker(m.coords, { icon }).addTo(map).bindPopup(popupHtml, {
            maxWidth: 270,
            autoPan: true,
            autoPanPaddingTopLeft: L.point(20, 30),
            autoPanPaddingBottomRight: L.point(20, 20)
        });

        marker.on('click', () => {
            selectMilestone(idx, true);
        });

        markers.push(marker);

        const card = document.createElement('button');
        card.type = 'button';
        card.className = `traj-step-card ${idx === currentIndex ? 'active' : ''}`;
        card.innerHTML = `
            <div class="traj-step-dot">${m.id}</div>
            <div class="traj-step-info">
                <div class="traj-step-meta">
                    <span class="traj-step-period">${m.period}</span>
                    <span>· ${m.city}</span>
                </div>
                <div class="traj-step-title">${m.title}</div>
                <div class="traj-step-org">${m.org}</div>
            </div>
        `;
        card.addEventListener('click', () => {
            selectMilestone(idx, true);
        });
        stepsContainer.appendChild(card);
    });

    function updateActiveUI(index) {
        currentIndex = index;
        const cards = stepsContainer.querySelectorAll('.traj-step-card');
        cards.forEach((c, i) => {
            c.classList.toggle('active', i === index);
        });

        milestones.forEach((_, i) => {
            const pinEl = document.getElementById(`traj-pin-${i}`);
            if (pinEl) {
                pinEl.classList.toggle('active-pin', i === index);
            }
            if (markers[i]) {
                markers[i].setZIndexOffset(i === index ? 1000 : i * 10);
            }
        });
    }

    function selectMilestone(index, fly = true) {
        updateActiveUI(index);
        const m = milestones[index];
        if (fly) {
            const targetPoint = map.project(m.coords, m.zoom);
            targetPoint.y -= 70;
            const offsetCenter = map.unproject(targetPoint, m.zoom);

            map.flyTo(offsetCenter, m.zoom, {
                animate: true,
                duration: 1.1
            });
        }
        markers[index].openPopup();
    }

    function fitFullTrajectory(animate = true) {
        const bounds = L.latLngBounds(milestones.map(m => m.coords));
        const fitOpts = {
            paddingTopLeft: [45, 50],
            paddingBottomRight: [45, 45],
            animate: animate,
            duration: 1.0
        };
        if (animate) {
            map.flyToBounds(bounds, fitOpts);
        } else {
            map.fitBounds(bounds, fitOpts);
        }
    }

    fitFullTrajectory(false);
    syncClusterView();
    updateActiveUI(currentIndex);
    setTimeout(() => {
        map.invalidateSize();
        fitFullTrajectory(false);
        syncClusterView();
    }, 250);

    const resetBtn = document.getElementById('traj-reset');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            map.closePopup();
            fitFullTrajectory(true);
        });
    }
});
