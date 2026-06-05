// Central inline-SVG icon set so we never depend on copied brand images.
// Headless-ready: data layers reference icons by name only.

const paths = {
  support:
    "M9 17v-2a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v2M3 8h18M5 8V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2M4 8v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8",
  headset:
    "M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2v1Zm16 0a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2v1Zm-3 5a4 4 0 0 1-4 2h-1",
  calendar:
    "M8 2v3M16 2v3M3.5 9h17M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm3 8h2m4 0h2m-8 4h2m4 0h2",
  medical:
    "M12 5v14M5 12h14M7 7h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z",
  data: "M5 4h14a1 1 0 0 1 1 1v4H4V5a1 1 0 0 1 1-1Zm-1 5h16v6H4V9Zm0 6h16v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4Zm3-8.5h.01M7 12h.01M7 17.5h.01",
  training: "M12 4 2 9l10 5 10-5-10-5Zm0 5v6m6-3v4a6 3 0 0 1-12 0v-4",
  assistant: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  executive:
    "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm-9 13a5 5 0 0 1 10 0M9 4l3-2 3 2",
  shield: "M12 3l8 3v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3Zm-3 8.5 2 2 4-4",
  accounting:
    "M6 3h9l3 3v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3 7h6M9 13h6M9 16h3M14 3v3h3",
  it: "M4 5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm4 15h8M12 16v4",
  cart: "M3 4h2l2.4 12.4a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
  truck:
    "M3 6h11v9H3V6Zm11 3h4l3 3v3h-7V9ZM7 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  cost: "M12 3v18m4-14a4 4 0 0 0-4-2c-2 0-4 1-4 3s2 3 4 3 4 1 4 3-2 3-4 3a4 4 0 0 1-4-2",
  globe:
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5-2.4 4-5.6 4-9s-1.5-6.6-4-9c-2.5 2.4-4 5.6-4 9s1.5 6.6 4 9ZM3 12h18",
  tailored:
    "M5 4h9l5 5v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm9 0v5h5M8 13l2 2 4-4",
  efficiency: "M13 2 4 14h7l-2 8 9-12h-7l2-8Z",
  lock: "M6 10V8a6 6 0 0 1 12 0v2m-13 0h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Zm7 5v3",
  office:
    "M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 21V10h5a1 1 0 0 1 1 1v10M3 21h18M7 8h2m-2 4h2m-2 4h2",
  quality:
    "M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 21l-4.9-2.8.9-5.5-4-3.9L9.5 8 12 3Z",
  rocket:
    "M5 15c-1 1-1 4-1 4s3 0 4-1m6.5-9.5a6 6 0 0 1-3 3L9 13l-2-2 1.5-2.5a6 6 0 0 1 3-3c4-2 7-1 7-1s1 3-1 7ZM14 9.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
  check: "M5 13l4 4L19 7",
  arrow: "M5 12h14M13 6l6 6-6 6",
  phone:
    "M4 5a2 2 0 0 1 2-2h2l2 5-2 1a12 12 0 0 0 5 5l1-2 5 2v2a2 2 0 0 1-2 2A16 16 0 0 1 4 5Z",
  mail: "M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 1 8 6 8-6",
  pin: "M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  linkedin: "M6.5 8.5v9M6.5 5.5v.01M11 17.5v-5a2.5 2.5 0 0 1 5 0v5m-5-5v5",
  facebook:
    "M14 8h2V5h-2a3 3 0 0 0-3 3v2H9v3h2v6h3v-6h2.2l.8-3H14V8.5a.5.5 0 0 1 .5-.5",
  youtube:
    "M3 9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V9Zm7 .5v5l4.5-2.5L10 9.5Z",
};

export default function Icon({
  name,
  path,
  className = "h-6 w-6",
  strokeWidth = 1.8,
}) {
  const d = path || paths[name] || paths.check;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
