// Sample Data Store (Use a real database/API in production)
const liveClassData = {
    'py45': {
        title: 'Python 45 Days programme',
        instructor: 'Dr. A.V Prabhu',
        duration: '45 days live class',
        price: '₹ 3000 only',
        material: 'Provide material',
        seats: 'Limited seats available',
        image: 'images/python.jpg'
    },
    'da90': {
        title: 'Data analytics',
        instructor: 'Dr. S.V Anu',
        duration: '90 days live class',
        price: '₹ 6000 only',
        material: 'Provide material',
        seats: '5 seats are available',
        image: 'images/dataanaltics.jpg'
    },
    // ... add data for all 8 cards here (ds90, ai100, ml60, mkt90, bia120, it100)
    'ds90': {
        title: 'Data Science',
        instructor: 'Dr. S.V Anu',
        duration: '90 days live class',
        price: '₹ 6000 only',
        material: 'Provide material',
        seats: '5 seats are available',
        image: 'images/datascience.png'
    },
    'ai100': {
        title: 'AI 100 days programme',
        instructor: 'Dr. A.V Prabhu',
        duration: '100 days live class',
        price: '₹ 20000 only',
        material: 'Provide material and video',
        seats: '3 seats are available',
        image: 'images/ai.jpg'
    },
    'ml60': {
        title: 'Machine Learning',
        instructor: 'Dr. B. Arun',
        duration: '60 days live class',
        price: '₹ 5000 only',
        material: 'Provide material',
        seats: 'Limited seats are available',
        image: 'images/full-stack1200.png'
    },
    'mkt90': {
        title: 'Marketing',
        instructor: 'Dr. S. Subbu',
        duration: '90 days live class',
        price: '₹ 10000 only',
        material: 'Provide material',
        seats: '10 seats are available',
        image: 'images/laptopgraph.jpg'
    },
    'bia120': {
        title: 'Business Intelligence analyst',
        instructor: 'Dr. S. Subbu',
        duration: '120 days live class',
        price: '₹ 15000 only',
        material: 'Provide material and video',
        seats: '6 seats are available',
        image: 'images/business intelligence.jpg'
    },
    'it100': {
        title: 'Information Technology',
        instructor: 'Dr. A. Aria',
        duration: '100 days live class',
        price: '₹ 20000 only',
        material: 'Provide material and video',
        seats: '3 seats are available',
        image: 'images/it.jpg'
    }
};

function openLivePopup(classId) {
    const data = liveClassData[classId];
    if (!data) return;

    // Populate the popup with data
    document.getElementById('popupTitle').textContent = data.title;
    document.getElementById('popupInstructor').textContent = data.instructor;
    document.getElementById('popupDuration').textContent = data.duration;
    document.getElementById('popupPrice').textContent = data.price;
    document.getElementById('popupMaterial').textContent = data.material;
    document.getElementById('popupSeats').textContent = data.seats;
    document.getElementById('popupImage').src = data.image;

    // Show the popup
    document.getElementById('liveDetailPopup').style.display = 'flex';
}

function closeLivePopup() {
    document.getElementById('liveDetailPopup').style.display = 'none';
}