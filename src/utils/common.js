export function getRemoteUrl(url) {
    return process.env.NODE_ENV === 'production'
        ? `${
            window.location.origin + window.location.pathname
        }/isv/kdtest/kwc/kwc_demo/${url}`
        : `./${url}`;
}