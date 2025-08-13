export const setToken = (token) => {
    localStorage.setItem("token", token);
};

export const getToken = () => {
    return localStorage.getItem("token");
};

export const removeToken = () => {
    localStorage.removeItem("token");
};

export const isAuthenticated = () => !!getToken();

export const setUsername = (username) => {
    localStorage.setItem("username", username);
};

export const getUsername = () => {
    return localStorage.getItem("username");
};

export const removeUsername = () => {
    localStorage.removeItem("username");
};
