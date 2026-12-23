// Everything the page shows. Each card: [title, picture, org and year, bullets, link, where to focus the picture when narrow].
const li = id => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`, yt = id => `https://www.youtube.com/watch?v=${id}`;
const BRANDS = [
  ['Flipkart', 'flipkart.png', 'Silver, Best Use of AR. 24.5 million people reached', 'CIDCA, 2023'],
  ['Snapchat', 'snapchat.svg', '1st in the Snapchat Lens Hackathon by Flipkart Labs', '2023'],
  ['Amazon', 'amazon.png', 'Smart Basket, from first search to AI-styled bundle', 'Art Director, 2024 to 2025'],
  ['Zepto', 'zepto.png', 'A Diwali game lens for ten-minute delivery', 'Tyroo'],
  ['Google', 'google.svg', 'Pixel 6a, unboxed in AR', 'Tyroo'],
  ['Meta', 'meta.svg', 'Interactive video inside WhatsApp', 'Working prototype, Flam'],
  ['JioHotstar', 'jiohotstar.png', 'Shoppable video across a working copy of the app', 'Prototype and pitch, Flam'],
  ['bigbasket', 'bigbasket.svg', 'Ads you can play with, from search to basket', 'Working prototype, Flam']];

const FLAM = {
  'Prototypes': [
    ['Flicks inside JioHotstar', 'jiohotstar', 'Flam × JioHotstar', ['A working copy of the streaming app', 'Playable ads in the stream, banners, micro-dramas and search', 'The client sees the product where it would live'], 'https://flicks-jiohotstar-demo-aifr.vercel.app/', '66% 50%'],
    ['Flicks inside noon', 'noon', 'Flam × noon', ['27 ad placements across noon, supermall, Food, Minutes and NowNow', 'Tap an option in the video and the price and button follow'], 'https://noon-x-flicks-poc.vercel.app/', '66% 50%'],
    ['Flicks inside bigbasket', 'bigbasket', 'Flam × bigbasket', ['Interactive video from home and search to the basket', 'Every placement is one tap away in the side list'], 'https://flicks-bigbasket-demo.vercel.app/', '66% 50%'],
    ['Every brand surface, interactive', 'whatsapp', 'Flam × WhatsApp', ['Find, try and pay without leaving the chat', 'Eleven steps, from first message to shopping from Status'], 'https://whatsapp-x-flicks-poc.vercel.app/', '71% 50%'],
    ['911 GT3. Pick yours.', 'porsche', 'Flick, Porsche concept', ['Swap the car’s colour while the film keeps playing', 'One button takes you to the configurator'], 'https://flicks.flamapp.live/s/6b26f8263f5e17a3c5c7b114', '25% 50%']],
  'Talking agents': [
    ['Sakshi, your RTO guide', 'sakshi', 'RTO Maharashtra concept', ['A visual agent for licences, permits and payments', 'Starts with a hello instead of a form', 'More than one language'], 'https://rto-sakshi-assist.lovable.app', '30% 50%'],
    ['Order by talking', 'kiosk', 'McDonald’s kiosk prototype, Riyadh', ['Say what you want and the kiosk builds the order', 'The full menu stays there for people who prefer to tap'], '', '88% 50%'],
    ['Riya', 'riya', 'Flam visual agent', ['A face-to-face conversation in the browser', 'Opens from a link'], '', '50% 50%']],
  'Pitch decks': [
    ['Building the vision, together', 'delhi', 'Flam × Government of Delhi', ['15 interactive slides that run in the browser', 'Airboards, visual agent, kiosk, voice agent and Flicks in one story'], 'https://flamxgovofdelhi.lovable.app/', '70% 50%'],
    ['Scan a QR. Explore in 3D.', 'delhi2', 'Same deck, slide 5', ['The room can scan and try it during the pitch', 'Opens on a phone with no app'], 'https://flamxgovofdelhi.lovable.app/#5', '85% 50%'],
    ['Flicks for JioHotstar', 'jiodeck', 'Flam × JioHotstar', ['A ten-slide pitch with live ads inside the slides', 'Pairs with the working prototype'], 'https://flam-jiohotstar-deck.vercel.app/', '75% 50%'],
    ['You didn’t watch an ad. You directed one.', 'fronx', 'Flicks keynote', ['Opens with a live ad the audience can change', 'Colour, world and model all switch in place'], 'https://storage.googleapis.com/bucket-fi-production-apps-0672ab2d/original/videos/je5w7lyzpm28wxl1jeygvr5k.html#1', '55% 50%']],
  'Automation': [['Central repository', 'One home for the team’s work'], ['Training module', 'With a live agent'], ['Dashboards', 'Kept up to date'], ['Delivery workflows', 'Research, reporting, QA and handoffs']]};

const TYROO = {
  'Brand lenses': [['Zepto', 'A Diwali game about quick delivery'], ['Google Pixel 6a|pixel', 'Phone features revealed in AR'], ['Coca-Cola|coke', 'A game that turns the sky into the playground'], ['SBI', 'Kick a real ball. Foot tracking keeps score'], ['Myntra', 'Raise your eyebrows to change the look'], ['Meesho', 'Tilt your head to find your Trendz style'], ['OnePlus Nord|oneplus', 'A phone, larger than life'], ['realme', 'Phone reveal as a football game'], ['Mamaearth', 'Try a lip shade, then buy it'], ['John Jacobs|johnjacobs', 'Sunglasses you can try on in 3D'], ['AJIO|ajio', 'Guess the price of the deal'], ['Yippee', 'Funny faces, comic-book style'], ['Oppo Reno 8T|oppo', 'A phone reveal you play'], ['BBLUNT', 'Hair colour try-on'], ['Navratri', 'Face and jewellery tracking'], ['Christmas', 'Voice recognition and 3D animation']]
    .map(([n, d]) => { const [t, f] = n.split('|'); return [t, 'l-' + (f || t.toLowerCase()), 'Snapchat AR lens', [d], '', '50% 50%']; }),
  'Storyboards': [['Prime Video cricket', 'prime', 'Game storyboard', ['A T20 batting game, frame by frame'], '', '50% 50%'], ['Cadbury Cookie Crush', 'cadbury', 'Game storyboard', ['Tap the cookies before they vanish'], '', '50% 50%'], ['realme reveal', 'realmesb', 'Lens storyboard', ['From camera switch to phone reveal'], '', '50% 50%'], ['Rummy', 'rummysb', 'Lens storyboard', ['A card game told in eight frames'], '', '50% 50%']]};

const WINS = [
  ['1st place', 'rank1', 'Snapchat Lens Hackathon, by Flipkart Labs', '2023', ['A playful way to win festival offers inside a shopping app', 'Open your mouth to win, then see the product in your room', '77 reactions and 36 comments on LinkedIn'], li('7061955676415156224')],
  ['Silver, Best Use of AR', 'silver', 'CIDCA, for Flipkart at Tyroo', '2023', ['24.5 million people reached', 'A second award that year for the Pulse AR lens'], ''],
  ['Exclusive collaboration', 'diwali', 'Snap, Diwali lens', '2023', ['A box of sweets comes alive when you point the camera at it', 'Noticed by The Indian Express'], li('7137719558794096640')],
  ['Selected', 'ladakh', 'Pluc TV and Snap, Ladakh', '2023', ['The AR lens for a high-altitude land art festival', 'About climate change and melting glaciers'], ''],
  ['Silver', 'prom', 'Snapchat Call for Creation', '2022', ['Prom Night, a full-body 3D outfit', '55 reactions on LinkedIn'], li('6940929857845346304')],
  ['Represented India', 'holi', 'Snap, Holi lens', '2022', ['Colour bursts across the real sky'], ''],
  ['3rd place', 'newyear', 'New Year Lensathon, Hack2skill', '2022', ['A head-tracked New Year resolution picker', 'Invited to the winners’ panel'], 'https://www.linkedin.com/posts/karishma-katiyar-21198811a_augmentedreality-arvr-ar-activity-6930869833425129472-LrhH']];

const CRAFT = {
  '3D': [['Ascari A10', 'car', 'Blender', ['Modelled, textured, lit and finished'], '', '50% 50%'], ['Splash', 'strawberry', 'Blender', ['Fluid simulation'], '', '50% 50%'], ['Ivy and brick', 'bicycle', 'Blender', ['An exterior built from nothing'], '', '35% 50%'], ['Chopper', 'bike', '3ds Max', ['Vehicle modelling'], '', '50% 50%'], ['Donuts', 'donut', 'Blender and Lightroom', ['Texture, light and appetite'], '', '60% 50%'], ['Winter', 'winter', 'Blender', ['Character and scene concept'], '', '70% 50%'], ['Bear on a bench', 'teddy', 'Blender', ['Late-afternoon light'], '', '35% 50%']],
  '2D': [['myBiz billboard', 'mybiz', 'MakeMyTrip', ['Key visual'], '', '50% 50%'], ['myBiz on the street', 'busstop', 'MakeMyTrip', ['Key visual for a bus shelter'], '', '50% 50%'], ['Make my trip for business', 'airplane', 'MakeMyTrip', ['Key visual, wide format'], '', '60% 50%'], ['Warrior', 'warrior', 'Digital painting', ['Study in light and cloth'], '', '35% 50%'], ['Portrait', 'pencil', 'Pencil', ['Where it started'], '', '60% 50%']],
  'Films': [['LaundryMagic', 'laundry', 'IFB launch film', ['Product launch film'], yt('QYJQD70nh6Q'), '55% 50%'], ['FastCool', 'fastcool', 'IFB launch film', ['An air conditioner taken apart in mid-air'], yt('vZUvrKeJijc'), '40% 50%'], ['Pikachu', 'pikachu', 'Snapchat lens, 2023', ['A T-shirt print that jumps out at you'], yt('3ZhCw7l_yNs'), '50% 50%']]};
