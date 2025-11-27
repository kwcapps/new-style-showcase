export function getImageUrl(url) {
    const isMobile = window.location.pathname.endsWith('mobile.html');
    const pathname = isMobile ? window.location.pathname.slice(0, -12) : window.location.pathname;
    return process.env.NODE_ENV === 'production'
        ? `${
            window.location.origin + pathname
        }/isv/kdtest/kwc/kwc_demo/${url}`
        : `./${url}`;
}