export const SITE_URL = (
	process.env.SITE_URL ?? "https://somtochukwu.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Somto";

export function githubAvatar(size: number) {
	return `https://avatars.githubusercontent.com/u/105394380?s=${size}`;
}

export const SOCIAL_IMAGE = {
	url: githubAvatar(400),
	width: 400,
	height: 400,
	alt: "Somtochukwu Francis",
};
