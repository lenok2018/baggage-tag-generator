export function generateTagNumber() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const datePart = `${year}${month}${day}`;
    const randomPart = String(Math.floor(10000 + Math.random() * 90000));
    return `TAG-${datePart}-${randomPart}`;
}
