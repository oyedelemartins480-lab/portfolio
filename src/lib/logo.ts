/** Centrelines of the MARS logo, traced in a 1400 x 407 box. delay and dur (seconds) are the drawing order. */
export const LOGO_W = 1400;
export const LOGO_H = 407;

export const STROKES = [
  { d: "M22 22 L136 186 Q164 230 192 186 L310 22 L310 386", delay: 0.2, dur: 0.95 }, // M
  { d: "M589 18 L722 388", delay: 1.05, dur: 0.5 }, // A, long side
  { d: "M452 388 L497 258 Q501 248 512 248 L640 248", delay: 1.4, dur: 0.5 }, // A, leg and bar
  { d: "M777 25 L868 25 A111 111 0 0 1 868 247 L790 247", delay: 1.85, dur: 0.7 }, // R, bowl
  { d: "M942 284 L998 386", delay: 2.4, dur: 0.28 }, // R, leg
  {
    d: "M1348 52 C1305 22 1265 24 1240 24 C1185 24 1150 58 1150 112 C1150 172 1205 190 1262 202 C1330 216 1380 240 1380 300 C1380 355 1335 386 1262 386 C1205 386 1168 372 1142 354",
    delay: 2.55,
    dur: 0.85,
  }, // S
];
