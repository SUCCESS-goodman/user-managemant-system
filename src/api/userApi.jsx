import axios from "axios";

const API_URL = "https://randomuser.me/api/?results=16";

export const fetchUsers = async () => {
    try {
        console.log("🔵 Fetching from RandomUser API...");
        const response = await axios.get(API_URL);
        console.log("✅ API Response:", response.data);

        // RandomUser API returns { results: [...] }
        const users = response.data.results || [];
        console.log(`✅ Fetched ${users.length} users`);

        // Transform the data to match our app structure
        const formattedUsers = users.map((user, index) => ({
            id: user.login.uuid || index + 1,
            email: user.email,
            first_name: user.name.first,
            last_name: user.name.last,
            avatar: user.picture.large,
            phone: user.phone,
            location: `${user.location.city}, ${user.location.country}`
        }));

        console.log("📝 Formatted users:", formattedUsers.slice(0, 2));
        return formattedUsers;

    } catch (error) {
        console.error("❌ Error fetching users:", error);

        // Fallback mock data
        return [
            {
                id: 1,
                email: "john.doe@example.com",
                first_name: "John",
                last_name: "Doe",
                avatar: "https://randomuser.me/api/portraits/men/1.jpg",
                phone: "123-456-7890",
                location: "New York, USA"
            },
            {
                id: 2,
                email: "jane.smith@example.com",
                first_name: "Jane",
                last_name: "Smith",
                avatar: "https://randomuser.me/api/portraits/women/1.jpg",
                phone: "098-765-4321",
                location: "London, UK"
            }
        ];
    }
};