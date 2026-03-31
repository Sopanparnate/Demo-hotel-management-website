// Ensure Lucide icons are initialized
if (typeof lucide !== 'undefined') {
    lucide.createIcons();
}

// Data Array - 15 Unique Rooms (Maintaining Theme)
const roomData = [
    // --- 1BHK Standard (Based on screenshot 1) ---
    { type: 'Premium 1BHK', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=600', desc: 'Perfect for solo travelers or couples. High-speed Wi-Fi included.', amenities: { icon1: 'wifi', text1: 'WiFi', icon2: 'wind', text2: 'AC' }, price: 89, isPopular: false },
    { type: 'Cozy 1BHK Studio', img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=600', desc: 'Minimalist luxury, ideal for short-stay professionals.', amenities: { icon1: 'key', text1: 'Smart Lock', icon2: 'check-circle', text2: 'Cleaned Daily' }, price: 79, isPopular: false },
    { type: '1BHK Garden Suite', img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=600', desc: 'Tranquil garden access from your doorstep.', amenities: { icon1: 'flower', text1: 'Garden Access', icon2: 'shield-check', text2: 'Private' }, price: 99, isPopular: true },

    // --- 2BHK Executive (Based on screenshot 2) ---
    { type: 'Executive 2BHK', img: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=600', desc: 'Spacious living for families with 24/7 room service and kitchenette.', amenities: { icon1: 'coffee', text1: 'Breakfast', icon2: 'tv', text2: 'Smart TV' }, price: 149, isPopular: false },
    { type: 'Family 2BHK Suite', img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=600', desc: 'Connected bedrooms with a larger living lounge.', amenities: { icon1: 'users', text1: 'Sleeps 4', icon2: 'flame', text2: 'Heated Floors' }, price: 159, isPopular: false },
    { type: 'Penthouse 2BHK', img: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=600', desc: 'Top-floor views with a modern shared workspace.', amenities: { icon1: 'eye', text1: 'City View', icon2: 'layout', text2: 'Study Nook' }, price: 179, isPopular: true },

    

    // --- Fill to 15 ---
    { type: 'Deluxe 1BHK', img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=600', desc: 'Deluxe comfort for extended corporate stays.', amenities: { icon1: 'wifi', text1: 'Fiber WiFi', icon2: 'wind', text2: 'AC' }, price: 119, isPopular: false },
    { type: '2BHK Residence', img: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=600', desc: 'Home away from home with all major appliances.', amenities: { icon1: 'refrigerator', text1: 'Full Fridge', icon2: 'utensils-crossed', text2: 'Dishwasher' }, price: 169, isPopular: false },
    { type: 'Royal Duplex', img: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=600', desc: 'Opulent dual-level suite for discerning guests.', amenities: { icon1: 'diamond', text1: 'Luxury Finish', icon2: 'key-round', text2: 'Concierge' }, price: 349, isPopular: false },
    { type: 'City-Side 1BHK', img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=600', desc: 'Urban essential, steps away from the business district.', amenities: { icon1: 'wifi', text1: 'WiFi', icon2: 'plug', text2: 'USB Power' }, price: 95, isPopular: false },
    { type: '2BHK Lofts', img: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?q=80&w=600', desc: 'Modern lofts with shared community lounge access.', amenities: { icon1: 'building', text1: 'Lounge Access', icon2: 'users', text2: 'Sleeps 4' }, price: 145, isPopular: false },
    { type: 'Duplex Penthouse', img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=600', desc: 'Breathtaking top-floor dual-level suite with spa access.', amenities: { icon1: 'droplets', text1: 'Spa Access', icon2: 'layers', text2: 'Two Floors' }, price: 399, isPopular: true },
];

const gridContainer = document.getElementById('room-grid');

// The Loop to Generate 15 Cards
function generateCards() {
    gridContainer.innerHTML = roomData.map(room => `
        <div class="luxe-card">
            ${room.isPopular ? `<span class="popular-badge">Most Popular</span>` : ''}
            
            <div class="card-img" style="background-image: url('${room.img}');"></div>
            
            <div class="card-body">
                <h3>${room.type}</h3>
                <p>${room.desc}</p>
                
                <div class="card-amenities">
                    <div class="amenity">
                        <i data-lucide="${room.amenities.icon1}"></i>
                        <span>${room.amenities.text1}</span>
                    </div>
                    <div class="amenity">
                        <i data-lucide="${room.amenities.icon2}"></i>
                        <span>${room.amenities.text2}</span>
                    </div>
                </div>
            </div>
            
            <div class="card-footer">
                <div class="price">$${room.price}<span>/night</span></div>
                <button class="btn-book-now">Book Now</button>
            </div>
        </div>
    `).join(''); // join converts array of strings to a single string

    // Re-initialize Lucide icons for the new HTML
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Execute the generation
generateCards();