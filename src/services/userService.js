
import api from "./api";

// Get all users
export const getUsers = async () => {
    const response = await api.get("/users");
    return response.data;
};

// Get one user
export const getUserById = async (userId) => {
    const response = await api.get(`/users/${userId}`);
    return response.data;
};

// Register a new user
export const registerUser = async (userData) => {
    const response = await api.post("/users", {
        ...userData,
        addresses: userData.addresses || [],
    });

    return response.data;
};

// Convert existing legacy address into address list
const getExistingAddresses = (user) => {
    if (Array.isArray(user.addresses)) {
        return user.addresses;
    }

    if (user.address && typeof user.address === "object") {
        return [{
            id: Date.now().toString(),
            type: "Home",
            ...user.address,
            isDefault: true,
        }];
    }

    return [];
};

// Save a new address
export const saveUserAddress = async (userId, address) => {
    const user = await getUserById(userId);

    const addresses = getExistingAddresses(user);

    const newAddress = {
        ...address,
        id: Date.now().toString(),
        type: address.type || "Home",
        isDefault: addresses.length === 0,
    };

    const updatedAddresses = [...addresses, newAddress];

    const response = await api.patch(`/users/${userId}`, {
        addresses: updatedAddresses,
    });

    return response.data;
};

// Update an existing address
export const updateUserAddress = async (
    userId,
    addressId,
    updatedAddress
) => {
    const user = await getUserById(userId);
    const addresses = getExistingAddresses(user);

    const updatedAddresses = addresses.map((address) =>
        address.id === addressId
            ? { ...address, ...updatedAddress, id: addressId }
            : address
    );

    const response = await api.patch(`/users/${userId}`, {
        addresses: updatedAddresses,
    });

    return response.data;
};

// Delete an address
export const deleteUserAddress = async (userId, addressId) => {
    const user = await getUserById(userId);
    const addresses = getExistingAddresses(user);

    let updatedAddresses = addresses.filter(
        (address) => address.id !== addressId
    );

    // Make another address default if the default was deleted
    if (
        addresses.some((address) => address.id === addressId && address.isDefault) &&
        updatedAddresses.length > 0
    ) {
        updatedAddresses = updatedAddresses.map((address, index) => ({
            ...address,
            isDefault: index === 0,
        }));
    }

    const response = await api.patch(`/users/${userId}`, {
        addresses: updatedAddresses,
    });

    return response.data;
};

// Set default address
export const setDefaultUserAddress = async (userId, addressId) => {
    const user = await getUserById(userId);
    const addresses = getExistingAddresses(user);

    const updatedAddresses = addresses.map((address) => ({
        ...address,
        isDefault: address.id === addressId,
    }));

    const response = await api.patch(`/users/${userId}`, {
        addresses: updatedAddresses,
    });

    return response.data;
};

// Update user's complete profile
export const updateUserProfile = async (userId, profileData) => {
    const response = await api.patch(`/users/${userId}`, {
        name: profileData.name,
        email: profileData.email,
        phone: profileData.phone,
    });

    return response.data;
};
// Reset password using registered email
export const resetUserPassword = async (
    email,
    currentPassword,
    newPassword
) => {
    const users = await getUsers();

    const user = users.find(
        (item) =>
            item.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!user) {
        throw new Error("No account found with this email.");
    }

    if (user.password !== currentPassword) {
        throw new Error("Current password is incorrect.");
    }

    const response = await api.patch(`/users/${user.id}`, {
        password: newPassword,
    });

    return response.data;
};