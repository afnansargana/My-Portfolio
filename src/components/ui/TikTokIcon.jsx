// TikTok mark from the Simple Icons library, tinted with the text colour.
const src = 'url(https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/tiktok.svg) center / contain no-repeat';

export default function TikTokIcon({ size = 18 }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, display: 'inline-block', backgroundColor: 'currentColor', mask: src, WebkitMask: src }}
    />
  );
}
