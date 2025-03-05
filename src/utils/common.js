export const shuffle = (arr) => {
    return [...arr].sort(() => 0.5 - Math.random())
}

export const buildUrl = (url, params) => {
    let urlWithParams = url;

    Object.entries(params).forEach(([key, value], i) => {
        const sign = !i ? "?" : "&";
        urlWithParams += `${sign}${key}=${value}`
    })

    return urlWithParams;
}

export const sumBy = (arr, key) => {
    if (!Array.isArray(arr)) return 0; // Prevent error
    if (!key) return arr.reduce((prev, cur) => prev + cur, 0);
    return arr.reduce((prev, cur) => prev + (cur[key] || 0), 0);
};
