function preloader() {
    const imagesList = [
        "./img/video.jpg",
        "./img/photos.jpg", 
        "./img/designs.jpg",
        "./img/masthead-bg.jpg"
    ];
    const images = [];
    for (let i = 0; i < imagesList.length; i++) {
        images[i] = new Image();
        images[i].src = imagesList[i];
    }
    
    console.log(`Preloaded images:\n\t${images[0].src}\n\t${images[1].src}\n\t${images[2].src}`);
}

function createNavigation() {
    let navData = ['home', 'about', 'contact', 'blog'];
    
    let header = document.querySelector('header');

    let nav = document.createElement('nav');

    let ul = document.createElement('ul');

    for (let item of navData) {
        let li = document.createElement('li');
        li.innerText = item;
        ul.appendChild(li);
    }

    nav.appendChild(ul);

    header.appendChild(nav);
}

const data = {
    videos: {
        heading: 'Professional Video Production',
        imgUrl: './img/video.jpg',
        imgAlt: 'Video production equipment',
        previewText: 'Our video production services bring your stories to life with cinematic quality and professional expertise. We handle everything from concept development to final editing, ensuring your message resonates with your audience.',
        fullText: 'Our team uses state-of-the-art cameras, lighting equipment, and sound recording devices to capture every moment with stunning clarity. Whether you need a corporate promotional video, a music video, or coverage of a special event, we deliver results that exceed expectations. We also offer drone videography for breathtaking aerial shots, multi-camera setup for live events, and professional color grading to give your videos that Hollywood look. With years of experience in the industry, we understand what it takes to create engaging content that stands out in today\'s crowded digital landscape. Let us help you tell your story through the power of video.'
    },
    photos: {
        heading: 'Creative Photography Services',
        imgUrl: './img/photos.jpg',
        imgAlt: 'Photography camera',
        previewText: 'Capture life\'s precious moments with our professional photography services. We specialize in a wide range of photography styles including portrait, event, commercial, and artistic photography.',
        fullText: 'Our photographers have an eye for detail and a passion for capturing authentic emotions and beautiful compositions. We use high-end cameras and professional lighting equipment to ensure every shot is perfectly exposed and composed. For portrait sessions, we create a comfortable environment that brings out your natural expressions. For events, we work discreetly to capture candid moments without interrupting the flow. Our commercial photography helps businesses showcase their products and services in the best possible light. We also offer photo editing and retouching services to enhance your images while maintaining a natural look. Whether you need headshots for your professional profile, coverage of a wedding or corporate event, or creative photos for your portfolio, we deliver images that you\'ll treasure for a lifetime.'
    },
    designs: {
        heading: 'Innovative Graphic Design',
        imgUrl: './img/designs.jpg',
        imgAlt: 'Graphic design tools',
        previewText: 'Transform your ideas into stunning visual communications with our graphic design services. Our creative team combines artistic talent with strategic thinking to create designs that not only look beautiful but also effectively communicate your message.',
        fullText: 'We offer a complete range of design services including logo and brand identity design, marketing materials like brochures and flyers, social media graphics, website design, packaging design, and custom illustrations. We take time to understand your brand, your audience, and your goals before putting pencil to paper. Every design element from color choices to typography is carefully considered to create a cohesive visual identity. We stay updated with the latest design trends and software to ensure your designs feel modern and fresh. Whether you\'re launching a new brand or refreshing an existing one, we create designs that help you stand out and connect with your target audience. Let us bring your vision to life with creative, professional design.'
    }
};

let contentArea = document.getElementById('dynamic-content');
let buttons = document.querySelectorAll('.service-btn');

function toggleText(event) {
    event.preventDefault();
    let contentArea = document.getElementById('dynamic-content');
    contentArea.classList.toggle('show-full');
    
    let link = event.target;
    if (link.tagName !== 'A') {
        link = link.closest('a');
    }
    
    if (contentArea.classList.contains('show-full')) {
        link.innerHTML = 'View Less <i class="fas fa-chevron-up"></i>';
    } else {
        link.innerHTML = 'View More <i class="fas fa-chevron-down"></i>';
    }
}

function handleSelection(eventObject) {
    for (let btn of buttons) {
        if (btn.hasAttribute('id')) {
            btn.removeAttribute('id');
        }
    }
    
    let clickedButton = eventObject.target.closest('.service-btn');
    clickedButton.id = 'active-button';
    
    contentArea.classList.remove('videos-layout', 'photos-layout', 'designs-layout', 'show-full');

    let buttonIcon = clickedButton.querySelector('i').className;
    
    if (buttonIcon.includes('fa-video')) {
        contentArea.innerHTML = `
            <h2>${data.videos.heading}</h2>
            <div class="content-wrapper">
                <div class="image-wrapper">
                    <img src="${data.videos.imgUrl}" alt="${data.videos.imgAlt}">
                </div>
                <div class="text-wrapper">
                    <p class="preview-text">${data.videos.previewText}</p>
                    <p class="full-text">${data.videos.fullText}</p>
                    <a href="#" class="view-more-link">View More <i class="fas fa-chevron-down"></i></a>
                </div>
            </div>
        `;
        contentArea.classList.add('videos-layout');
    } else if (buttonIcon.includes('fa-camera')) {
        contentArea.innerHTML = `
            <h2>${data.photos.heading}</h2>
            <div class="content-wrapper">
                <div class="image-wrapper">
                    <img src="${data.photos.imgUrl}" alt="${data.photos.imgAlt}">
                </div>
                <div class="text-wrapper">
                    <p class="preview-text">${data.photos.previewText}</p>
                    <p class="full-text">${data.photos.fullText}</p>
                    <a href="#" class="view-more-link">View More <i class="fas fa-chevron-down"></i></a>
                </div>
            </div>
        `;
        contentArea.classList.add('photos-layout');
    } else if (buttonIcon.includes('fa-paint-brush')) {
        contentArea.innerHTML = `
            <h2>${data.designs.heading}</h2>
            <div class="content-wrapper">
                <div class="image-wrapper">
                    <img src="${data.designs.imgUrl}" alt="${data.designs.imgAlt}">
                </div>
                <div class="text-wrapper">
                    <p class="preview-text">${data.designs.previewText}</p>
                    <p class="full-text">${data.designs.fullText}</p>
                    <a href="#" class="view-more-link">View More <i class="fas fa-chevron-down"></i></a>
                </div>
            </div>
        `;
        contentArea.classList.add('designs-layout');
    }
    
    let viewMoreLink = document.querySelector('.view-more-link');
    if (viewMoreLink) {
        viewMoreLink.addEventListener('click', toggleText);
    }
}

window.addEventListener('load', function() {
    preloader();
    createNavigation();

    let videoBtn = document.querySelectorAll('.service-btn')[0];
    let photosBtn = document.querySelectorAll('.service-btn')[1];
    let designsBtn = document.querySelectorAll('.service-btn')[2];
    
    videoBtn.innerHTML = '<i class="fas fa-video"></i><span> Videos</span>';
    photosBtn.innerHTML = '<i class="fas fa-camera"></i><span> Photos</span>';
    designsBtn.innerHTML = '<i class="fas fa-paint-brush"></i><span> Designs</span>';
    
    contentArea.classList.add('videos-layout');
    
    let viewMoreLink = document.querySelector('.view-more-link');
    if (viewMoreLink) {
        viewMoreLink.addEventListener('click', toggleText);
    }
    
    for (let btn of buttons) {
        btn.addEventListener('click', handleSelection);
    }
});