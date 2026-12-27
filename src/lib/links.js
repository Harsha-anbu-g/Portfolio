/* For links that leave this site. */
export const newTab = { target: "_blank", rel: "noopener noreferrer" };

/* "https://www.towinly.com/" becomes "www.towinly.com", to show an address as text. */
export const hostOf = (url) => new URL(url).hostname;

/* The account name at the end of a profile address. */
export const handleOf = (url) => new URL(url).pathname.split("/").filter(Boolean).at(-1);
