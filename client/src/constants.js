export const RAW_URLS = {
  a: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261215_192941_a8fc605c-0e19-4dd4-bd85-4425a57e3fe1.png',
  b: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261215_192943_f5325b01-3cc7-4b2d-902a-1f36fb60bbe0.png',
  c: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261215_192945_54e7ccc1-eedc-4b01-9f5d-7701355abdce.png',
};

export const IMG_URLS = {
  a: `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(RAW_URLS.a)}&w=2048&q=85`,
  b: `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(RAW_URLS.b)}&w=2048&q=85`,
  c: `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(RAW_URLS.c)}&w=2048&q=85`,
};

export const CROPS = {
  q0: { img: 'a', x: 76,   y: 4,    w: 872,  h: 849,  natW: 2048, cx: 0.501, cw: 0.0298, colour: '#C88F6F' },
  q1: { img: 'a', x: 1100, y: 4,    w: 872,  h: 849,  natW: 2048, cx: 0.501, cw: 0.0298, colour: '#D58767' },
  q2: { img: 'a', x: 76,   y: 1028, w: 872,  h: 849,  natW: 2048, cx: 0.501, cw: 0.0298, colour: '#715849' },
  q3: { img: 'a', x: 1100, y: 1028, w: 872,  h: 849,  natW: 2048, cx: 0.501, cw: 0.0298, colour: '#CCBCAA' },
  b:  { img: 'b', x: 230,  y: 0,    w: 1515, h: 1294, natW: 2048, cx: 0.528, cw: 0.0284, colour: '#C58159' },
  c:  { img: 'c', x: 72,   y: 0,    w: 1212, h: 1956, natW: 1360, cx: 0.5,   cw: 0.0305, colour: '#775540' },
};

export const LAMP_MAP = {
  L1: 'q3', L4: 'q1', L2: 'q2', L3: 'q0',
  B1: 'q3', B2: 'q2', C: 'b', X: 'c',
};

export const FRAMES = {
  land: {
    W: 1440, H: 810,
    logo: [60, 36, 24],
    nav: { x: [144, 227, 307], y: 34, size: 17 },
    soc: { x: 1288, y: 38 },
    lamps: {
      L1: [1076, 259, 302],
      L4: [1220, 620, 320],
      L2: [877, 443, 314],
      L3: [768, 783, 375],
      B1: [1175, 190, 330, 14],
      B2: [1425, 905, 470, 18],
      C:  [455, 576, 550],
      X:  [997, 790, 447],
    },
    lineArts: {
      LA: [909, 330, 306],
      LB: [1202, 234, 228],
    },
    words: {
      w0: [48, 325, 692],
      w1: [36, 756, 1022],
      w3: [44, 700, 1024],
    },
    heroMeta: [58, 340, 640, 20, 30],
    copy1: [765, 195, 510, 15, 22],
    copy2: [133, 175, 420, 18, 27],
    btn2:  [133, 355, 182, 48, 18],
    specsL:[55, 540, 18],
    bullets: {
      b1: [147, 540, 170, 16, 24],
      b2: [333, 540, 170, 16, 24],
      b3: [538, 540, 170, 16, 24],
      b4: [147, 652, 170, 16, 24],
      b5: [333, 652, 170, 16, 24],
      b6: [538, 652, 170, 16, 24],
    },
    head: [108, 128, 46],
    btn3: [109, 222, 172, 48, 18],
  },
  port: {
    W: 390, H: 844,
    logo: [20, 22, 20],
    nav: { x: [64, 112, 163], y: 22, size: 13 },
    soc: null,
    lamps: {
      L1: [318, 150, 104],
      L4: [332, 322, 112],
      L2: [200, 240, 128],
      L3: [218, 424, 172],
      B1: [338, 110, 150, 10],
      B2: [392, 800, 210, 12],
      C:  [225, 372, 300],
      X:  [250, 428, 196],
    },
    lineArts: {
      LA: [292, 380, 170],
      LB: [226, 205, 90],
    },
    words: {
      w0: [16, 495, 358],
      w1: [12, 790, 366],
      w3: [12, 700, 366],
    },
    heroMeta: [20, 495, 350, 16, 23],
    copy1: [20, 395, 350, 13, 19],
    copy2: [20, 452, 350, 14, 21],
    btn2:  [20, 560, 156, 44, 15],
    specsL:[20, 642, 15],
    bullets: {
      b1: [34, 672, 100, 12, 17],
      b2: [154, 672, 100, 12, 17],
      b3: [274, 672, 100, 12, 17],
      b4: [34, 740, 100, 12, 17],
      b5: [154, 740, 100, 12, 17],
      b6: [274, 740, 100, 12, 17],
    },
    head: [20, 440, 27],
    btn3: [20, 492, 156, 44, 15],
  },
};
