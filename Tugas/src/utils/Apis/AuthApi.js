import AxiosInstance from "../AxiosInstance";

export const loginAPI = async (email, password) => {
    // Deploy: password dicek SERVER-side via POST /api/auth/login.
    // Server mengembalikan token (disimpan untuk request tulis) + user
    // tanpa password. Token berlaku 8 jam.
    if (!import.meta.env.DEV) {
        const res = await AxiosInstance.post("/auth/login", { email, password });
        const { token, user } = res.data;
        if (!token || !user) throw new Error("Email atau password salah!");
        localStorage.setItem("psk_token", token);
        return user;
    }

    // Lokal (json-server): tetap cara lama — cari user berdasarkan email,
    // password dibandingkan client-side.
    const res = await AxiosInstance.get("/user", { params: { email } });
    const user = res.data[0]; // Ambil data pertama

    if (!user) throw new Error("Email tidak ditemukan bos!");
    if (user.password !== password) throw new Error("Password salah!");

    return user;
};
export const registerAPI = async (data) => {
    // Nembak POST ke /user buat nambahin data baru
    const res = await AxiosInstance.post("/user", data);
    return res.data;
};