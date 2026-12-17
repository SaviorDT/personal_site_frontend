// 把站內路徑補上目前網域，變成可直接貼給別人的完整網址。
// 已經是 http(s):// 開頭的輸入原樣回傳，避免重複補網域。
export const buildAbsoluteUrl = (path = '') => {
    if (/^https?:\/\//i.test(path)) return path;
    return `${window.location.origin}/${path.replace(/^\/+/, '')}`;
};

export default buildAbsoluteUrl;
