export function generateOtp(length: number = 5): string {
    const max = Math.pow(10, length);
    const otp = Math.floor(Math.random() * max);
    return otp.toString().padStart(length, "0");
}