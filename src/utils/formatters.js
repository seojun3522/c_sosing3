export const formatDateTime = (timestamp) => {
    if (!timestamp) return { date: '날짜모름', time: '' };
    const dObj = new Date(timestamp);
    if (isNaN(dObj.getTime())) return { date: '날짜모름', time: '' };
    const y = String(dObj.getFullYear()).slice(-2);
    const m = String(dObj.getMonth() + 1).padStart(2, '0');
    const d = String(dObj.getDate()).padStart(2, '0');
    const hh = String(dObj.getHours()).padStart(2, '0');
    const mm = String(dObj.getMinutes()).padStart(2, '0');
    return { date: `${y}-${m}-${d}`, time: `${hh}:${mm}` };
};
