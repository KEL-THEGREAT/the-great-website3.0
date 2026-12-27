// Settings you can change. Save the file and re-upload it to your host.
const CONFIG = {
  accent: '#230d3c',                 // main brand colour
  price: 24.89,                         // price of every cap, in pounds
  freeShipping: 50,                  // basket total (in pounds) that earns free shipping
  promoCodes: { GREAT10: 10 },       // promo codes: CODE: percent off, e.g. { GREAT10: 10, WELCOME5: 5 }
  dropDate: '2027-02-16T00:00:00',   // when the next drop goes live (year-month-dayTHH:MM:SS); subscribers get in 1 hour earlier
  editions: {                        // limited edition sizes and how many are already sold (sample numbers)
    dad:   { size: 200, sold: 41 },
    snap:  { size: 200, sold: 118 },
    truck: { size: 200, sold: 76 },
    panel: { size: 200, sold: 163 }
  },
  signupEndpoint: 'https://formspree.io/f/xzegyywq'  // paste a form address here to collect sign-ups, e.g. 'https://formspree.io/f/yourid'
};
