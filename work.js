// Everything the page shows. Each card: [title, picture, org and year, bullets, views, where to focus the picture when narrow].
// A view is [frame, label, address]. Frames: phone, desk, deck, wide, post.
const yt = id => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
const tube = id => `https://www.youtube.com/watch?v=${id}`;
const post = id => ['post', 'Post', `https://www.linkedin.com/embed/feed/update/urn:li:activity:${id}`], drive = id => ['phone', 'Video', `https://drive.google.com/file/d/${id}/preview`];
const app = u => [['phone', 'Phone', u], ['desk', 'Desktop', u]], deck = u => [['deck', 'Deck', u]];
// Full-size originals from the earlier portfolio. If one ever fails to load, the small copy in w/ takes over.
const OLD = 'https://karishma3dartist.weebly.com/uploads/8/2/3/8/82383814/', ORIGINAL = { 'l-ajio': 'ajiobbs-001_orig.jpeg', 'l-bblunt': 'bblunt-001_orig.jpeg', 'l-pixel': 'google-001_orig.jpeg', 'l-johnjacobs': 'johnjacobs-001_orig.jpeg', 'l-mamaearth': 'mamaearth-001_orig.jpeg', 'l-meesho': 'meesho-001_orig.jpeg', 'l-myntra': 'myntrabfs-001_orig.jpeg', 'l-oneplus': 'oneplus-001_orig.jpeg', 'l-realme': 'realme-001_orig.jpeg', 'l-oppo': 'reno-8t-001_orig.jpeg', 'l-sbi': 'sbififa-001_orig.jpeg', 'l-yippee': 'yippee-001_orig.jpeg', 'l-zepto': 'zeptodiwali-001_orig.jpeg', 'l-navratri': 'navratri-001_orig.jpeg', 'l-christmas': 'christmas-001_orig.jpeg', 'l-coke': 'coco-cola-001_orig.jpeg', silver: 'flipkart-001.jpeg', rank1: 'flipkart2-001.jpeg', prom: 'prom-001.jpeg', holi: 'holi-001.jpeg', diwali: 'diwali-001.jpeg', ladakh: 'ladakhi-artwork-001.jpeg', newyear: 'new-year-001.jpeg', car: 'img-20190303-232725_orig.png', strawberry: 'strawberry-smooth1_orig.jpg', bicycle: 'img-20180815-233825_orig.jpg', bike: '8807351_orig.jpg', donut: 'b.png', winter: 'img-20180716-222142_orig.jpg', teddy: 'test31-01_orig.jpg', attic: 'img-20181001-003533_orig.png', coupe: '8481637_orig.jpg', armour: '236629_orig.jpg', scooter: 'testpng12hd-01_orig.png', pumpkin: 'pumpkin16_orig.jpg', keyvisuals: 'mmt-keyvisualsall_orig.png', night: '3rs-illustration_orig.jpg', faces: 'backup-of-illustration-1-1_orig.jpg', vectorcars: 'car-2_orig.jpg', graphic: 'desin-3_orig.jpg', live: 'img-20160315-023354_orig.jpg', spotify: 'sb-copy-1_orig.png', diwalisb: 'diwaliportal-sb_orig.png', mybiz: '3.png', busstop: '2_orig.png', airplane: '7_orig.png', warrior: 'redraw-3_orig.png', pencil: 'img-20160705-201238_orig.jpg', prime: 'sb_orig.png', cadbury: 'sb-copy-0_orig.png', realmesb: 'realmesb_orig.png', rummysb: 'nostragamussbv3-min_orig.png' };
// The pictures inside one card: [label, file]. The first is the one shown before hovering.
const parts = (...list) => list.map(([label, file]) => ['still', label, OLD + file]);
const FILMS = { goel: 'https://i.ytimg.com/vi/TnSix6kzI44/sddefault.jpg', pikachu: 'https://i.ytimg.com/vi/3ZhCw7l_yNs/maxresdefault.jpg', laundry: 'https://i.ytimg.com/vi/QYJQD70nh6Q/maxresdefault.jpg', neon: 'https://drive.google.com/thumbnail?id=1lgQy94iuVqGiSaBVkazZEet-KfKBYWcK&sz=w1080' };
const src = n => ORIGINAL[n] ? OLD + ORIGINAL[n] : FILMS[n] || `w/${n}.webp`;
const BRANDS = [
  ['Hyundai', 'hyundai.svg', 'Airboard delivery', 'Flam'],
  ['Google', 'google.svg', 'Airboard delivery at Flam. Pixel 6a in AR at Tyroo', 'Flam and Tyroo'],
  ['Samsung', 'samsung.svg', 'Airboard delivery', 'Flam'],
  ['Amazon', 'amazon.png', 'Smart Basket, from first search to AI-styled bundle', 'Art Director, 2024 to 2025'],
  ['Flipkart', 'flipkart.png', 'Silver, Best Use of AR. 24.5 million people reached', 'CIDCA, 2023'],
  ['Snapchat', 'snapchat.svg', '1st in the Snapchat Lens Hackathon by Flipkart Labs', '2023'],
  ['Zepto', 'zepto.png', 'A Diwali game lens for ten-minute delivery', 'Tyroo'],
  ['Meta', 'meta.svg', 'How interactive video fits social and chat', 'Product concepts, Flam'],
  ['JioHotstar', 'jiohotstar.png', 'How playable ads fit an OTT platform', 'Product concept and pitch, Flam'],
  ['bigbasket', 'bigbasket.svg', 'How interactive video fits grocery', 'Product concept, Flam']];

// The technology: [title, field, picture, what it does, Karishma's part, [link text, tab, card]].
const TECH = [
  ['Change one thing. Keep the film.', 'Interactive video', 'tech-video', 'Only the product changes, or only the scene, inside a video that is already running. Everything else stays as it was.', 'Worked out the pipeline logic for the swap, closely with the engineering team.', ['Try a swap', 0, 3]],
  ['A face people will talk to.', 'Visual agents, Fantom model', 'tech-agent', 'Appearance, skin and lip sync, held together while the agent speaks.', 'Shaped lip sync and appearance through feedback, and worked on the prototypes that test it.', ['Meet an agent', 1, 0]],
  ['A voice of its own.', 'Text to speech, Finesse model', 'tech-voice', 'Turns written answers into natural speech, on Flam’s own model.', 'Worked closely with the team that trained and fine-tuned it.'],
  ['Answers that hold up.', 'RAG and language models', 'tech-knowledge', 'An agent for a public service has to answer from the right document, not from a guess.', 'Worked with the fine-tuning team on chunking, context efficiency and fewer hallucinations.'],
  ['Weeks of work, now hours.', 'Automation', 'tech-automation', 'Research, training, reporting and delivery, set up as pipelines the whole team uses.', 'Built the central repository, the training module with a live agent, the dashboards and the fast output pipeline.'],
  ['Any place can be the screen.', 'Airboards, augmented reality', 'tech-airboard', 'Scan a code and the scene in front of you comes alive. No app to install.', 'Delivered Airboards for Hyundai, Google and Samsung.']];

// A card can carry a seventh value: the address its live version or its YouTube page opens at in a new tab.
const wide = u => [['wide', 'Agent', u]];
const FLAM = {
  'Concepts by industry': [
    ['OTT platforms', 'jiohotstar', 'Ads you can play, inside the stream', ['Placed in the stream, banners, micro-dramas and search', 'Built into a working copy of the app, so the team sees the fit at once'], app('https://flicks-jiohotstar-demo-aifr.vercel.app/'), '66% 50%'],
    ['Marketplaces', 'noon', 'Video that sells as it plays', ['27 placements across shopping, food and quick delivery', 'Tap an option in the video and the price and button follow'], app('https://noon-x-flicks-poc.vercel.app/'), '66% 50%'],
    ['Grocery', 'bigbasket', 'From search to basket', ['Interactive video from home and search through to the basket', 'Every placement is one tap away in the side list'], app('https://flicks-bigbasket-demo.vercel.app/'), '66% 50%'],
    ['Automotive', 'porsche', 'A launch film you configure', ['Swap the car’s colour while the film keeps playing', 'One button takes you to the configurator'], deck('https://flicks.flamapp.live/s/6b26f8263f5e17a3c5c7b114'), '25% 50%']],
  'Talking agents': [
    ['Sakshi, a guide to transport services', 'sakshi', 'Public services concept', ['Licences, permits and payments, in conversation', 'Starts with a hello instead of a form', 'More than one language'], wide('https://rto-sakshi-assist.lovable.app'), '30% 50%', 'https://rto-sakshi-assist.lovable.app'],
    ['The kiosk, order by talking', 'kiosk', 'Restaurant kiosk concept', ['Say what you want and the kiosk builds the order', 'The full menu stays there for people who prefer to tap'], [['wide', '', 'w/kiosk.webp']], '100% 50%', 'https://flam-dev--demo-aistra-demoaistra-ui.ap-south.modal.run/demo/mcd/?key=wbyj8jP2XUdasKTlDsd3iuojwJPO0XbL'],
    ['Riya', 'riya', 'Face-to-face agent', ['A conversation in the browser', 'Opens from a link'], [['wide', '', 'w/riya.webp']], '50% 50%', 'https://app.talk.flamapp.ai/share?project_id=6b20ce1c99eeae3c57e4396c&client_key=ak_jxxsesk6ojgm4g1']],
  'Pitch decks': [
    ['Building the vision, together', 'delhi', 'Government of Delhi', ['15 interactive slides that run in the browser', 'Airboards, visual agent, kiosk, voice agent and video in one story'], deck('https://flamxgovofdelhi.lovable.app/'), '70% 50%'],
    ['Scan a QR. Explore in 3D.', 'delhi2', 'Same deck, slide 5', ['The room can scan and try it during the pitch', 'Opens on a phone with no app'], deck('https://flamxgovofdelhi.lovable.app/#5'), '85% 50%'],
    ['Interactive video for OTT', 'jiodeck', 'Streaming platform', ['A ten-slide pitch with live ads inside the slides', 'Pairs with the working prototype'], deck('https://flam-jiohotstar-deck.vercel.app/'), '75% 50%']],
  'Presentation': [
    ['You didn’t watch an ad. You directed one.', 'keynote', 'Keynote', ['Opens with a live ad the audience can change', 'Colour, world and model all switch in place'], deck('https://storage.googleapis.com/bucket-fi-production-apps-0672ab2d/original/videos/je5w7lyzpm28wxl1jeygvr5k.html#1'), '50% 50%']]};

const TYROO = {
  'Brand lenses': [['Zepto', 'A Diwali game about quick delivery', '1umGDhtK5UQ9tmhppDzu49KmEBcFrBiAF'], ['Google Pixel 6a|pixel', 'Phone features revealed in AR', '188YcGtCJE2e-JJlUjfx5_C1CFkaPhVoU'], ['Coca-Cola|coke', 'A game that turns the sky into the playground', '11HXzKtPOKuBAjnsK06rufVMc56tbkwhK'], ['SBI', 'Kick a real ball. Foot tracking keeps score', '16uL7G1nlLDKt-yY1yfhF13ECKzk-oJmM'], ['Myntra', 'Raise your eyebrows to change the look', '1_dJ-AQ56EVVe-8LWZFqfAh0SpH7VzlH0'], ['Meesho', 'Tilt your head to find your Trendz style'], ['OnePlus Nord|oneplus', 'A phone, larger than life', '1jAB0KxbYws3PExDITMTIbeNrEPVlnStd'], ['realme', 'Phone reveal as a football game', '17v6SlrgVe2Y93GYyxCkK5JkWQ2KoodcK'], ['Mamaearth', 'Try a lip shade, then buy it', '1bUt4_Y7JnLvJv1eVE9kkgFdNgWsMgkUb'], ['John Jacobs|johnjacobs', 'Sunglasses you can try on in 3D', '1OOLBJ84yrYIsrhXzxM33b5gY3xsmXFG9'], ['AJIO|ajio', 'Guess the price of the deal', '12GV2oAWpIPQKOQDugArp7R3aHCXrCfSY'], ['Yippee', 'Funny faces, comic-book style', '101RR8ss7eHfnkQqza__mDNXf8LupvU1N'], ['Oppo Reno 8T|oppo', 'A phone reveal you play', '1XhQXyH-K0rtUkkrNsLrqoCqDtbkWXLEF'], ['BBLUNT', 'Hair colour try-on', '1thdM5s-Dj2MsqOI2K-aaC5XI_Sezj563'], ['Navratri', 'Face and jewellery tracking', '1-HQpeyz1ZEo09i4BbJ5SL2sn1-OIdt-g'], ['Christmas', 'Voice recognition and 3D animation', '1Hub_2CjNCvuMFGBJ61NVVN9gnLPp6lOU']]
    .map(([n, d, v]) => { const [t, f] = n.split('|'); return [t, 'l-' + (f || t.toLowerCase()), 'Snapchat AR lens', [d], v ? [drive(v)] : [], '50% 50%']; }),
  'Storyboards': [['Prime Video cricket', 'prime', 'Game storyboard', ['A T20 batting game, frame by frame'], [], '50% 50%'], ['Cadbury Cookie Crush', 'cadbury', 'Game storyboard', ['Tap the cookies before they vanish'], [], '50% 50%'], ['realme reveal', 'realmesb', 'Lens storyboard', ['From camera switch to phone reveal'], [], '50% 50%'], ['Rummy', 'rummysb', 'Lens storyboard', ['A card game told in eight frames'], [], '50% 50%'], ['Spotify', 'spotify', 'Lens storyboard', ['A lens told in seven frames'], [], '50% 50%'], ['Diwali portal', 'diwalisb', 'Lens storyboard', ['A festival portal, step by step'], [], '50% 50%']]};

const WINS = [
  ['1st place', 'rank1', 'Snapchat Lens Hackathon, by Flipkart Labs', '2023', ['A playful way to win festival offers inside a shopping app', 'Open your mouth to win, then see the product in your room', '77 reactions and 36 comments on LinkedIn'], [drive('1lgQy94iuVqGiSaBVkazZEet-KfKBYWcK'), post('7061955676415156224')]],
  ['Silver, Best Use of AR', 'silver', 'CIDCA, for Flipkart at Tyroo', '2023', ['24.5 million people reached', 'A second award that year for the Pulse AR lens'], [drive('1dYPiQOa5LQqPPgrit5Oq4VBLgILADUh1')]],
  ['Exclusive collaboration', 'diwali', 'Snap, Diwali lens', '2023', ['A box of sweets comes alive when you point the camera at it', 'Noticed by The Indian Express'], [drive('1CEoutUFK_T8JkPARO-6p5ZJIAtGxev_K'), post('7137719558794096640')]],
  ['Selected', 'ladakh', 'Pluc TV and Snap, Ladakh', '2023', ['The AR lens for a high-altitude land art festival', 'About climate change and melting glaciers'], [drive('1TEtdHnfTQDxoR0E-wW8wQrjYifuBibM2')]],
  ['Silver', 'prom', 'Snapchat Call for Creation', '2022', ['Prom Night, a full-body 3D outfit', '55 reactions on LinkedIn'], [drive('1mnUzXGCwzO5RFTr-XTkKOQt5ug2z5iQy'), post('6940929857845346304')]],
  ['Represented India', 'holi', 'Snap, Holi lens', '2022', ['Colour bursts across the real sky'], [drive('1LlsA072_sdfNZL-fPOu1oT78QZiUXfmS')]],
  ['3rd place', 'newyear', 'New Year Lensathon, Hack2skill', '2022', ['A head-tracked New Year resolution picker', 'Invited to the winners’ panel'], [drive('18vbPqCYGoU-N68p8CKbmr1jB3uuUzwRH'), post('6930869833425129472')]]];

const CRAFT = {
  '3D': [
    ['Ascari A10', 'car', 'Blender', ['Modelled, textured, lit and finished'], parts(['Final', 'img-20190303-232725_orig.png'], ['Wireframe', 'capture5_orig.png'], ['Side', 'img-20190303-232938_orig.png'], ['Rear', 'img-20190303-232824_orig.png']), '50% 50%'],
    ['Donuts', 'donut', 'Blender and Lightroom', ['Texture, light and appetite'], parts(['Final', 'b.png'], ['Model', 'f_orig.png'], ['Tones', 'c_orig.png'], ['Close-up', 'a_orig.png']), '60% 62%', '', 'tall'],
    ['Ivy and brick', 'bicycle', 'Blender and Photoshop', ['An exterior built from nothing'], parts(['Final', 'img-20180815-233825_orig.jpg'], ['Clay', 'test-clay23_orig.jpg'], ['Raw render', 'test-raw14_orig.jpg']), '35% 60%'],
    ['Splash', 'strawberry', 'Blender', ['Fluid simulation'], parts(['Final', 'strawberry-smooth1_orig.jpg'], ['Simulation', 'strawberry3fluid-simulation_orig.jpg']), '50% 50%'],
    ['Interiors', 'attic', 'Blender and 3ds Max', ['Rooms modelled, textured and lit'], parts(['Attic', 'img-20181001-003533_orig.png'], ['Attic model', 'img-20181002-133028_orig.jpg'], ['Bedroom', '9415591_orig.jpg']), '65% 50%'],
    ['Bear on a bench', 'teddy', 'Blender', ['Late-afternoon light'], parts(['Final', 'test31-01_orig.jpg'], ['Clay', 'test31-clay_orig.jpg']), '35% 40%'],
    ['Chopper', 'bike', '3ds Max', ['Vehicle modelling'], parts(['Side', '8807351_orig.jpg'], ['Front', '9647081_orig.jpg']), '50% 50%'],
    ['Sports car', 'coupe', '3ds Max', ['Vehicle modelling, texture and light'], parts(['Front', '8481637_orig.jpg'], ['Rear', '8691156_orig.jpg']), '60% 50%'],
    ['Armoured car', 'armour', '3ds Max', ['Shown in clay, to read the model'], parts(['Front', '236629_orig.jpg'], ['Rear', '3344657_orig.jpg']), '50% 50%'],
    ['Toy scooter', 'scooter', 'Blender', ['Vehicle modelling and render'], [], '40% 50%'],
    ['Pumpkin night', 'pumpkin', 'Blender and Photoshop', ['Entry for the CG Cookie pumpkin contest, 2018'], [], '50% 60%', '', 'tall'],
    ['Winter', 'winter', 'Blender and Photoshop', ['Character and scene concept'], [], '70% 50%']],
  '2D': [
    ['myBiz, on billboards', 'mybiz', 'MakeMyTrip campaign', ['Key visuals made for the skyline'], parts(['Billboard', '3_orig.png'], ['Tower', '6_orig.png'], ['Building', '1_orig.png']), '50% 40%', '', 'tall'],
    ['myBiz, at street level', 'busstop', 'MakeMyTrip campaign', ['The same idea, resized for people walking past'], parts(['Shelter', '2_orig.png'], ['Windows', '5_orig.png'], ['Bench', '7_orig.png'], ['Sign', '4_orig.png']), '55% 40%'],
    ['myBiz, the full set', 'keyvisuals', 'MakeMyTrip campaign', ['Every key visual, side by side'], [], '50% 50%'],
    ['Warrior', 'warrior', 'Digital painting', ['Study in light and cloth'], [], '35% 50%'],
    ['Night figure', 'night', 'Illustration', ['A face built from shadow and leaves'], [], '50% 50%'],
    ['Vector portraits', 'faces', 'Vector illustration', ['A likeness from flat shapes and few colours'], parts(['Colour blocks', 'backup-of-illustration-1-1_orig.jpg'], ['Three tones', 'backup-of-illustration-2_orig.jpg']), '50% 22%', '', 'tall'],
    ['Vector cars', 'vectorcars', 'Vector illustration', ['Reflections and paint, all in paths'], parts(['Red', 'car-2_orig.jpg'], ['Blue', 'untitled-2_orig.jpg'], ['White', 'vector-car-copy_orig.jpg']), '50% 50%'],
    ['Graphics', 'graphic', 'Vector illustration', ['Posters, marks and objects'], parts(['Sneakers', 'desin-3_orig.jpg'], ['Logo', 'backup-of-logo-2_orig.jpg'], ['Dial', 'untitled-kk-design-2_orig.jpg']), '50% 50%'],
    ['Sketches', 'pencil', 'Pencil on paper', ['Where it started'], parts(['One', 'img-20160705-201238_orig.jpg'], ['Two', 'img-20160612-161615_orig.jpg'], ['Three', 'img-20160705-201340_orig.jpg']), '50% 25%', '', 'tall'],
    ['Live drawing', 'live', 'Pencil on paper', ['Drawn from life'], parts(['One', 'img-20160315-023354_orig.jpg'], ['Two', 'img-20160705-202035_orig.jpg']), '50% 20%', '', 'tall']],
  'Films': [
    ['LaundryMagic', 'laundry', 'IFB launch film', ['Product launch film'], deck(yt('QYJQD70nh6Q')), '55% 50%', tube('QYJQD70nh6Q')],
    ['FastCool', 'fastcool', 'IFB launch film', ['An air conditioner taken apart in mid-air'], deck(yt('vZUvrKeJijc')), '40% 50%', tube('vZUvrKeJijc')],
    ['Goel VR film', 'goel', 'Dreamstead, 360 film', ['Drag inside the film to look around'], deck(yt('TnSix6kzI44')), '50% 50%', tube('TnSix6kzI44')],
    ['Pikachu', 'pikachu', 'Snapchat lens, 2023', ['A T-shirt print that jumps out at you'], [['phone', 'Film', yt('3ZhCw7l_yNs')]], '50% 50%', tube('3ZhCw7l_yNs')]]};
