const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('./models/User');
const Request = require('./models/Request');
const Camp = require('./models/Camp');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const tamilNames = [
    "Karthikeyan", "Anbarasu", "Muthuvel", "Selvamani", "Arulmozhi",
    "Ramesh Kumar", "Suresh Pillai", "Dinesh Babu", "Senthil Kumar", "Vignesh Shanth",
    "Meenakshi", "Kavitha", "Priya Darshini", "Deepika", "Tamilselvi",
    "Lakshmi Narayanan", "Vijay Sethupathi", "Ajith Kumar", "Surya Prakash", "Vikram",
    "Nandhini", "Janani", "Ramya", "Shanthi", "Gayathri"
];

const tamilCities = [
    "Chennai", "Madurai", "Coimbatore", "Tiruchirappalli", "Salem",
    "Tirunelveli", "Erode", "Vellore", "Thoothukudi", "Thanjavur"
];

const bloodTypes = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB for seeding...');

        // Clear existing data
        await User.deleteMany({});
        await Request.deleteMany({});
        await Camp.deleteMany({});
        console.log('🗑️  Cleared old data.');

        // 1. Create Donors
        const donors = [];
        for (let i = 0; i < 20; i++) {
            const name = tamilNames[i % tamilNames.length];
            const city = tamilCities[Math.floor(Math.random() * tamilCities.length)];
            const bloodType = bloodTypes[Math.floor(Math.random() * bloodTypes.length)];

            donors.push({
                name: `${name} (Donor)`,
                email: `donor${i + 1}@example.com`,
                password: 'password123',
                role: 'donor',
                bloodType,
                city,
                phone: `9${Math.floor(Math.random() * 900000000 + 100000000)}`,
                isAvailable: true
            });
        }

        const createdDonors = [];
        for (const donor of donors) {
            try {
                const d = await User.create(donor);
                createdDonors.push(d);
            } catch (err) {
                console.error(`❌ Failed to create donor ${donor.name}:`, err.message);
                throw err;
            }
        }
        console.log(`👨‍⚕️ Seeded ${createdDonors.length} Tamil Nadu Donors.`);

        // 2. Create Requesters & Requests
        const requesters = [];
        for (let i = 0; i < 5; i++) {
            const name = tamilNames[(i + 20) % tamilNames.length];
            const city = tamilCities[Math.floor(Math.random() * tamilCities.length)];

            requesters.push({
                name: `${name} (Requester)`,
                email: `requester${i + 1}@example.com`,
                password: 'password123',
                role: 'requester',
                city,
                phone: `7${Math.floor(Math.random() * 900000000 + 100000000)}`
            });
        }

        const createdRequesters = await User.create(requesters);
        console.log(`🙋 Seeded ${createdRequesters.length} Tamil Nadu Requesters.`);

        const requests = [];
        createdRequesters.forEach((requester, index) => {
            const bloodType = bloodTypes[Math.floor(Math.random() * bloodTypes.length)];
            const city = tamilCities[Math.floor(Math.random() * tamilCities.length)];

            requests.push({
                requesterId: requester._id,
                bloodType,
                unitsNeeded: Math.floor(Math.random() * 5) + 1,
                city,
                hospitalName: `${city} Government Hospital`,
                contactName: requester.name.split(' ')[0],
                contactPhone: requester.phone,
                urgency: ['high', 'critical', 'moderate'][index % 3],
                status: 'open',
                description: `Urgent requirement for surgery in ${city}. Please help!`
            });
        });

        await Request.insertMany(requests);
        console.log(`🚨 Seeded ${requests.length} Live Help Requests.`);

        // 3. Create Camps
        const camps = [
            {
                title: "Mega Blood Donation Drive",
                organization: "Red Cross Tamil Nadu",
                date: new Date(Date.now() + 86400000 * 5), // 5 days from now
                startTime: "09:00 AM",
                endTime: "04:00 PM",
                location: "Marina Beach Grounds",
                city: "Chennai",
                contactPhone: "9876543210",
                description: "Annual mega drive. Free health checkup for all donors!"
            },
            {
                title: "Youth for Life Blood Camp",
                organization: "Lion's Club Madurai",
                date: new Date(Date.now() + 86400000 * 10), // 10 days from now
                startTime: "10:00 AM",
                endTime: "05:00 PM",
                location: "Gandhi Museum Hall",
                city: "Madurai",
                contactPhone: "9123456789",
                description: "Special drive for college students and young professionals."
            },
            {
                title: "Emergency Response Camp",
                organization: "Rotary Coimbatore",
                date: new Date(Date.now() + 86400000 * 2), // 2 days from now
                startTime: "08:00 AM",
                endTime: "02:00 PM",
                location: "PSG Hospital Auditorium",
                city: "Coimbatore",
                contactPhone: "9000012345",
                description: "Helping build buffer stock for upcoming festival season."
            }
        ];

        await Camp.insertMany(camps);
        console.log(`🏕️  Seeded ${camps.length} Blood Donation Camps.`);

        // 4. Create Organization Users
        const orgs = [
            {
                name: "Red Cross Tamil Nadu",
                email: "redcross@example.com",
                password: "password123",
                role: "organization",
                city: "Chennai",
                phone: "9876543210"
            },
            {
                name: "Rotary Coimbatore",
                email: "rotary@example.com",
                password: "password123",
                role: "organization",
                city: "Coimbatore",
                phone: "9000012345"
            }
        ];

        await User.insertMany(orgs);
        console.log(`🏢 Seeded ${orgs.length} Organizations.`);

        console.log('\n✨ Seeding Complete! Login with any email (donor1@example.com, etc) and password: password123');
        process.exit();
    } catch (error) {
        console.error('❌ Seeding Error:', error.name, error.message);
        if (error.code) console.error('Error Code:', error.code);
        if (error.errors) console.error('Validation Errors:', Object.keys(error.errors));
        process.exit(1);
    }
};

seedDB();
