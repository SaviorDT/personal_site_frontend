import { buildAbsoluteUrl } from './buildAbsoluteUrl';

describe('buildAbsoluteUrl', () => {
    it('在站內路徑前補上目前網域', () => {
        expect(buildAbsoluteUrl('/api/share/abc')).toBe(`${window.location.origin}/api/share/abc`);
    });
    it('沒有開頭斜線的路徑（如短網址 key）也能補成完整網址', () => {
        expect(buildAbsoluteUrl('abc')).toBe(`${window.location.origin}/abc`);
    });
    it('已經是完整網址就原樣回傳', () => {
        expect(buildAbsoluteUrl('https://example.com/x')).toBe('https://example.com/x');
    });
});
