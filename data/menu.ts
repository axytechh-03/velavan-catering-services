export type MenuType = 'veg' | 'nonveg'

export interface MenuItem {
  id: string
  categoryId: string
  nameEn: string
  nameTa: string
  descEn?: string
  descTa?: string
  badge?: string
  isSignature?: boolean
  isLive?: boolean
  isVeg?: boolean
}

export interface MenuCategory {
  id: string
  nameEn: string
  nameTa: string
  iconName: string
  badge?: string
  menuType?: MenuType
}

export const menuCategories: MenuCategory[] = [
  { id: 'sweets', nameEn: 'Traditional Sweets', nameTa: 'ஸ்வீட் வகைகள்', iconName: 'Sparkles', badge: 'Pure Ghee', menuType: 'veg' },
  { id: 'soups', nameEn: 'Aromatic Soups', nameTa: 'சூப் வகைகள்', iconName: 'Soup', badge: 'Hot Starters', menuType: 'veg' },
  { id: 'welcomeDrinks', nameEn: 'Welcome Coolers & Shakes', nameTa: 'வெல்கம் டிரிங்க்ஸ்', iconName: 'GlassWater', badge: 'Fresh Fruits', menuType: 'veg' },
  { id: 'idliBreakfast', nameEn: 'Idli & Morning Tiffin', nameTa: 'இட்லி & காலை சிற்றுண்டி', iconName: 'Utensils', badge: 'Breakfast Special', menuType: 'veg' },
  { id: 'dosaRoast', nameEn: 'Crispy Dosas & Uthappams', nameTa: 'தோசை & ஊத்தப்பம்', iconName: 'Flame', badge: 'Live Tawa Counter', menuType: 'veg' },
  { id: 'biryaniPulao', nameEn: 'Dum Biryanis & Pulaos', nameTa: 'பிரியாணி & புலாவ் வகைகள்', iconName: 'Flame', badge: 'Seeraga Samba', menuType: 'veg' },
  { id: 'starters', nameEn: 'Starters & Crisps', nameTa: 'ஸ்டார்ட்டர் வகைகள்', iconName: 'Cookie', badge: 'Crispy Hot', menuType: 'veg' },
  { id: 'rotisBreads', nameEn: 'Rotis, Parottas & Breads', nameTa: 'ரொட்டி & புரோட்டா வகைகள்', iconName: 'Wheat', badge: 'Live Counter', menuType: 'veg' },
  { id: 'graviesCurries', nameEn: 'Rich Gravies & Curries', nameTa: 'கிரேவி & குழம்பு வகைகள்', iconName: 'ChefHat', badge: 'Traditional Spices', menuType: 'veg' },
  { id: 'chutneysSambars', nameEn: 'Chutneys, Sambars & Kuzhambus', nameTa: 'சட்னி, சாம்பார் & குழம்பு வகைகள்', iconName: 'UtensilsCrossed', badge: 'Authentic Kongu', menuType: 'veg' },
  { id: 'riceRasam', nameEn: 'Rice Specialties & Rasam', nameTa: 'சாதம் & ரசம் வகைகள்', iconName: 'Bowl', badge: 'Herbal & Traditional', menuType: 'veg' },
  { id: 'payasamDesserts', nameEn: 'Payasam & Royal Desserts', nameTa: 'பாயாசம் & டெசர்ட்', iconName: 'IceCream', badge: 'Wedding Special', menuType: 'veg' },
  { id: 'lunchVegetables', nameEn: 'Feast Poriyals & Kootu', nameTa: 'மதிய விருந்து காய்கறிகள்', iconName: 'Salad', badge: 'Farm Fresh', menuType: 'veg' },
  { id: 'beveragesPan', nameEn: 'Pickles, Hot Milk & Paan', nameTa: 'ஊறுகாய், பானங்கள் & தாம்பூலம்', iconName: 'Coffee', badge: 'Traditional Finish', menuType: 'veg' },
]

export const nonVegMenuCategories: MenuCategory[] = [
  { id: 'nv-starters', nameEn: 'Starters', nameTa: 'ஸ்டார்ட்டர் வகைகள்', iconName: 'Flame', menuType: 'nonveg' },
  { id: 'nv-main-course', nameEn: 'Main Course', nameTa: 'முதன்மை உணவு வகைகள்', iconName: 'ChefHat', menuType: 'nonveg' },
  { id: 'nv-biryani-pulao', nameEn: 'Biryani & Pulao', nameTa: 'பிரியாணி & புலாவ் வகைகள்', iconName: 'Flame', menuType: 'nonveg' },
  { id: 'nv-rolls-pasta-sandwiches', nameEn: 'Rolls, Pasta & Sandwiches', nameTa: 'ரோல்ஸ், பாஸ்தா & சான்ட்விச்', iconName: 'Sandwich', menuType: 'nonveg' },
]

export const allMenuCategories: MenuCategory[] = [
  ...menuCategories,
  ...nonVegMenuCategories,
]

export const nonVegMenuItems: MenuItem[] = [
  // 1. Starters
  { id: 'nv-st-1', categoryId: 'nv-starters', nameEn: 'Chicken Nuggets', nameTa: 'சிக்கன் நக்கெட்ஸ்', isVeg: false },
  { id: 'nv-st-2', categoryId: 'nv-starters', nameEn: 'Peri Peri Chicken Nuggets', nameTa: 'பெரி பெரி சிக்கன் நக்கெட்ஸ்', isVeg: false },
  { id: 'nv-st-3', categoryId: 'nv-starters', nameEn: 'Chicken Manchurian', nameTa: 'சிக்கன் மஞ்சூரியன்', isVeg: false },
  { id: 'nv-st-4', categoryId: 'nv-starters', nameEn: 'Fried Chicken', nameTa: 'ஃப்ரைடு சிக்கன்', isVeg: false },

  // 2. Main Course
  { id: 'nv-mc-1', categoryId: 'nv-main-course', nameEn: 'Butter Chicken', nameTa: 'பட்டர் சிக்கன்', isVeg: false },
  { id: 'nv-mc-2', categoryId: 'nv-main-course', nameEn: 'Hyderabad Chicken Curry', nameTa: 'ஹைதராபாத் சிக்கன் கறி', isVeg: false },
  { id: 'nv-mc-3', categoryId: 'nv-main-course', nameEn: 'Pepper Chicken Gravy', nameTa: 'பெப்பர் சிக்கன் கிரேவி', isVeg: false },

  // 3. Biryani & Pulao
  { id: 'nv-bp-1', categoryId: 'nv-biryani-pulao', nameEn: 'Ambur Chicken Biryani', nameTa: 'ஆம்பூர் சிக்கன் பிரியாணி', isVeg: false },
  { id: 'nv-bp-2', categoryId: 'nv-biryani-pulao', nameEn: 'Mutton Biryani', nameTa: 'மட்டன் பிரியாணி', isVeg: false },
  { id: 'nv-bp-3', categoryId: 'nv-biryani-pulao', nameEn: 'Chicken Biryani', nameTa: 'சிக்கன் பிரியாணி', isVeg: false },
  { id: 'dish-1797674129475', categoryId: 'nv-biryani-pulao', nameEn: 'Dindigul mutton biryani', nameTa: 'திண்டுக்கல் மட்டன் பிரியாணி', isSignature: true, isVeg: false },

  // 4. Rolls, Pasta & Sandwiches
  { id: 'nv-rp-1', categoryId: 'nv-rolls-pasta-sandwiches', nameEn: 'Chicken Kathi Roll', nameTa: 'சிக்கன் காத்தி ரோல்', isVeg: false },
  { id: 'nv-rp-2', categoryId: 'nv-rolls-pasta-sandwiches', nameEn: 'Chicken Tikka Kathi Roll', nameTa: 'சிக்கன் டிக்கா காத்தி ரோல்', isVeg: false },
  { id: 'nv-rp-3', categoryId: 'nv-rolls-pasta-sandwiches', nameEn: 'Non Veg Pasta', nameTa: 'நான் வெஜ் பாஸ்தா', isVeg: false },
  { id: 'nv-rp-4', categoryId: 'nv-rolls-pasta-sandwiches', nameEn: 'Veg & Non Veg Sandwich', nameTa: 'வெஜ் & நான் வெஜ் சான்ட்விச்', isVeg: false },
]

export const menuItems: MenuItem[] = [
  // 1. Sweets
  { id: 'sw-1', categoryId: 'sweets', nameEn: 'Kaju Katli', nameTa: 'காஜு கத்லி', descEn: 'Rich, melt-in-the-mouth diamond cashew confection made with grade-A cashews and pure saffron.', descTa: 'முதல் தர முந்திரியால் செய்யப்பட்ட பாரம்பரிய காஜு கத்லி.', badge: 'Bestseller', isSignature: true },
  { id: 'sw-2', categoryId: 'sweets', nameEn: 'Kaju Watermelon Sweet', nameTa: 'காஜூ வாட்டர் மெலன்', descEn: 'Artisanal cashew sweet crafted into delicate watermelon slices with natural pistachio and beetroot hues.', descTa: 'தர்பூசணி வடிவில் கலைநயத்துடன் உருவான காஜூ ஸ்வீட்.', badge: 'Chef Art' },
  { id: 'sw-3', categoryId: 'sweets', nameEn: 'Traditional Kaju Katli', nameTa: 'பாரம்பரிய காஜூ கத்லி', descEn: 'Pure silver-foiled diamond cashew fudge.', descTa: 'பாரம்பரிய காஜூ கத்லி.' },
  { id: 'sw-4', categoryId: 'sweets', nameEn: 'Crispy Apple Jalebi', nameTa: 'ஆப்பிள் ஜிலேபி', descEn: 'Fresh sliced apple rings coated in aromatic batter, fried in pure ghee, and soaked in kesar syrup.', descTa: 'ஆப்பிள் பழத் துண்டுகளுடன் தூய நெய்யில் சுடப்பட்ட ஆப்பிள் ஜிலேபி.', badge: 'Special' },
  { id: 'sw-5', categoryId: 'sweets', nameEn: 'Royal Rasmalai', nameTa: 'ரசமலாய்', descEn: 'Soft spongy cottage cheese dumplings submerged in chilled saffron and pistachio infused rabri.', descTa: 'குங்குமப்பூ, ஏலக்காய் பாலில் ஊறிய மென்மையான ரசமலாய்.', isSignature: true },
  { id: 'sw-6', categoryId: 'sweets', nameEn: 'Malai Roll', nameTa: 'மலாய் ரோல்', descEn: 'Delicate milk mawa rolls stuffed with pistachio and almond cream.', descTa: 'சுவையான பாலேடு மலாய் ரோல்.' },
  { id: 'sw-7', categoryId: 'sweets', nameEn: 'Chocolate Rasgulla', nameTa: 'சாக்லேட் ரசகுல்லா', descEn: 'Modern wedding delight soaked in rich cocoa milk nectar.', descTa: 'சாக்லேட் சுவை கலந்த ரசகுல்லா.' },
  { id: 'sw-8', categoryId: 'sweets', nameEn: 'Strawberry Rasgulla', nameTa: 'ஸ்ட்ராபெர்ரி ரசகுல்லா', descEn: 'Pink strawberry-infused soft Bengali chenna balls.', descTa: 'ஸ்ட்ராபெர்ரி சுவை ஊட்டப்பட்ட ரசகுல்லா.' },
  { id: 'sw-9', categoryId: 'sweets', nameEn: 'Malai Cham Cham', nameTa: 'மலாய் சம்சம்', descEn: 'Traditional festive sweet garnished with silver leaf and roasted almond flakes.', descTa: 'பாரம்பரிய மலாய் சம்சம்.' },
  { id: 'sw-10', categoryId: 'sweets', nameEn: 'Kesar Basundi', nameTa: 'குங்குமப்பூ பாசுந்தி', descEn: 'Slow-simmered condensed whole milk with dry fruit slivers and nutmeg.', descTa: 'மெதுவாக சுண்டக்காய்ச்சிய குங்குமப்பூ பாசுந்தி.', badge: 'Rich' },
  { id: 'sw-11', categoryId: 'sweets', nameEn: 'Dry Fruit Halwa', nameTa: 'ட்ரை ஃப்ரூட் அல்வா', descEn: 'Nutrient-rich squares loaded with cashews, almonds, pistachios, and figs.', descTa: 'முந்திரி, பாதாம், பிஸ்தா கலந்த நட்ஸ் ஸ்வீட்.' },
  { id: 'sw-12', categoryId: 'sweets', nameEn: 'Kala Jamun', nameTa: 'காலா ஜாமூன்', descEn: 'Caramelized deep-fried milk dumplings stuffed with aromatic khoya and saffron.', descTa: 'சுவையான நெய் காலா ஜாமூன்.' },
  { id: 'sw-13', categoryId: 'sweets', nameEn: 'Gulab Jamun', nameTa: 'குலோப் ஜாமூன்', descEn: 'Golden dumplings floating in cardamom-rose scented sugar syrup.', descTa: 'ரோஜா இதழ் வாசம் கமழும் குலோப் ஜாமூன்.' },
  { id: 'sw-14', categoryId: 'sweets', nameEn: 'Nagpur Jamun', nameTa: 'நாக்பூர் ஜாமூன்', descEn: 'Mawa-rich elongated royal jamun.', descTa: 'நாக்பூர் பாரம்பரிய ஸ்பெஷல் ஜாமூன்.' },
  { id: 'sw-15', categoryId: 'sweets', nameEn: 'Badam Cake', nameTa: 'பாதாம் கேக்', descEn: 'Velvety almond fudge prepared with California blanched almonds and pure country ghee.', descTa: 'தூய பாதாமில் செய்த பாதாம் கேக்.' },
  { id: 'sw-16', categoryId: 'sweets', nameEn: 'Pure Ghee Badam Halwa', nameTa: 'பாதாம் அல்வா', descEn: 'The pride of South Indian wedding feasts; hot, molten, pure almond halwa dripping with ghee.', descTa: 'நெய் வழியும் சூடான கல்யாண பாதாம் அல்வா.', badge: 'Royal Sweet', isSignature: true },
  { id: 'sw-17', categoryId: 'sweets', nameEn: 'Badam Katli', nameTa: 'பாதாம் கத்லி', descEn: 'Delicate slivers of pure almond paste.', descTa: 'பாதாம் கத்லி.' },
  { id: 'sw-18', categoryId: 'sweets', nameEn: 'Fresh Milk Barfi', nameTa: 'மில்க் பர்பி', descEn: 'Pristine white condensed milk fudge with cardamom.', descTa: 'பால் கோவா பர்பி.' },
  { id: 'sw-19', categoryId: 'sweets', nameEn: 'Pineapple Fruit Kesari', nameTa: 'பைனாப்பிள் ஃப்ரூட் கேசரி', descEn: 'Golden semolina halwa with pineapple bits, roasted cashews, and golden raisins.', descTa: 'பைனாப்பிள், முந்திரி, திராட்சை கலந்த பைனாப்பிள் ஃப்ரூட் கேசரி.' },
  { id: 'sw-20', categoryId: 'sweets', nameEn: 'Sapota (Chikoo) Kesari', nameTa: 'சப்போட்டா கேசரி', descEn: 'Innovative seasonal kesari featuring the natural honeyed aroma of sapota fruit.', descTa: 'சப்போட்டா பழக் கூழ் சேர்த்த மணமணக்கும் கேசரி.' },
  { id: 'sw-21', categoryId: 'sweets', nameEn: 'Rava Kesari', nameTa: 'ரவா கேசரி', descEn: 'Traditional Tamil wedding ghee rava kesari.', descTa: 'பாரம்பரிய திருமண நெய் ரவா கேசரி.' },
  { id: 'sw-22', categoryId: 'sweets', nameEn: 'Poosani Halwa (Kasi Halwa)', nameTa: 'பூசணி அல்வா (காசி அல்வா)', descEn: 'Translucent ash pumpkin delicacy simmered in ghee with cardamom, melon seeds, and fried nuts.', descTa: 'சுவையான வெள்ளை பூசணி காசி அல்வா.', badge: 'Tradition' },
  { id: 'sw-23', categoryId: 'sweets', nameEn: 'Gajar (Carrot) Halwa', nameTa: 'கேரட் அல்வா', descEn: 'Grated Delhi red carrots simmered in full-cream milk, khoa, and pure ghee.', descTa: 'பால், கோவா சேர்த்த சூடான கேரட் அல்வா.' },
  { id: 'sw-24', categoryId: 'sweets', nameEn: 'Moti Pak', nameTa: 'மோதி பாகு', descEn: 'Royal Rajasthani sweet prepared with roasted gram flour and saffron syrup.', descTa: 'சுவையான மோதி பாகு பலகாரம்.' },
  { id: 'sw-25', categoryId: 'sweets', nameEn: 'Moti Laddu', nameTa: 'மோதி லட்டு', descEn: 'Tiny golden gram flour pearls bound with ghee, melon seeds, and fragrant cloves.', descTa: 'நெய் மணக்கும் மோதி லட்டு.' },
  { id: 'sw-26', categoryId: 'sweets', nameEn: 'Balaji Laddu (Tirupati Style)', nameTa: 'பாலாஜி லட்டு', descEn: 'Auspicious grand wedding laddu loaded with edible camphor, whole cardamom, sugar crystals, and cashews.', descTa: 'திருப்பதி பாணியில் முந்திரி, கற்கண்டு, ஏலக்காய் கலந்த பாலாஜி லட்டு.', badge: 'Auspicious', isSignature: true },
  { id: 'sw-27', categoryId: 'sweets', nameEn: 'Paneer Jalebi', nameTa: 'பன்னீர் ஜிலேபி', descEn: 'Crispy outside, succulent inside fresh chenna spirals in saffron syrup.', descTa: 'தூய பன்னீரில் சுடப்பட்ட ஜிலேபி.' },
  { id: 'sw-28', categoryId: 'sweets', nameEn: 'Chandrakala & Suryakala', nameTa: 'சந்திரகலா & சூரியகலா', descEn: 'Golden flaky pastry crescents filled with rich spiced khoya and nuts.', descTa: 'கோவா மற்றும் நட்ஸ் பூரணம் கொண்ட சந்திரகலா.' },
  { id: 'sw-29', categoryId: 'sweets', nameEn: 'Tirunelveli Wheat Halwa', nameTa: 'திருநெல்வேலி கோதுமை அல்வா', descEn: 'Original slow-stirred whole wheat milk halwa with glistening cow ghee.', descTa: 'நெய் மணக்கும் திருநெல்வேலி கோதுமை அல்வா.', badge: 'Must Try' },

  // 2. Soups
  { id: 'sp-1', categoryId: 'soups', nameEn: 'Special Mulligatawny Soup', nameTa: 'ஸ்பெஷல் மிளகுத்தண்ணீர் (முள்ளிகடவ்னி) சூப்', descEn: 'Historic Anglo-Indian pepper lentil broth infused with curry leaf essence and roasted cumin.', descTa: 'பாரம்பரிய மிளகு மற்றும் பருப்பு நறுமண முள்ளிகடவ்னி சூப்.', badge: 'Signature Soup', isSignature: true },
  { id: 'sp-2', categoryId: 'soups', nameEn: 'Chettinad Mushroom Soup', nameTa: 'காளான் செட்டிநாடு சூப்', descEn: 'Fiery and comforting button mushroom broth tempered with freshly cracked black peppercorns.', descTa: 'நாட்டு மிளகு, பூண்டு வாசம் மணக்கும் செட்டிநாடு காளான் சூப்.' },
  { id: 'sp-3', categoryId: 'soups', nameEn: 'Cream of Mushroom Soup', nameTa: 'கிரீம் ஆப் மஷ்ரூம் சூப்', descEn: 'Velvety cream broth with finely sautéed button mushrooms and fresh herbs.', descTa: 'வெண்ணெய் மற்றும் கிரீம் கலந்த மஷ்ரூம் சூப்.' },
  { id: 'sp-4', categoryId: 'soups', nameEn: 'Cream of Tomato Soup with Croutons', nameTa: 'கிரீம் ஆப் தக்காளி சூப்', descEn: 'Farm-ripe vine tomato soup topped with buttery herb croutons.', descTa: 'நாட்டுக் காய்கறி தக்காளி கிரீம் சூப் வித் க்ரௌட்டன்ஸ்.' },
  { id: 'sp-5', categoryId: 'soups', nameEn: 'Vazhaithandu (Banana Stem) Herbal Soup', nameTa: 'வாழைத்தண்டு மூலிகை சூப்', descEn: 'Healthy, medicinal plantain stem broth cooked with shallots, cumin, and mild spices.', descTa: 'உடலுக்கு குளிர்ச்சியூட்டும் மருத்துவ வாழைத்தண்டு சூப்.', badge: 'Healthy' },
  { id: 'sp-6', categoryId: 'soups', nameEn: 'Moringa (Murungai Keerai) Clear Soup', nameTa: 'முருங்கை கீரை கிளியர் சூப்', descEn: 'Revitalising organic drumstick leaves broth infused with garlic, shallots, and cracked pepper.', descTa: 'சத்துக்கள் நிறைந்த முருங்கை கீரை கிளியர் சூப்.' },
  { id: 'sp-7', categoryId: 'soups', nameEn: 'Cream of Broccoli Soup', nameTa: 'கிரீம் ஆப் புரோக்கோலி சூப்', descEn: 'Silky purée of tender green broccoli with roasted garlic and single cream.', descTa: 'கிரீம் மற்றும் பூண்டு நறுமண புரோக்கோலி சூப்.' },
  { id: 'sp-8', categoryId: 'soups', nameEn: 'French Caramelised Onion Soup', nameTa: 'பிரெஞ்ச் ஆனியன் சூப்', descEn: 'Sweetly browned onions slowly simmered in rich vegetable stock.', descTa: 'பொன்னிற வெங்காயம் கலந்த பிரெஞ்ச் ஆனியன் சூப்.' },
  { id: 'sp-9', categoryId: 'soups', nameEn: 'Mixed Vegetable Clear Soup', nameTa: 'மிக்ஸ்டு வெஜ் கிளியர் சூப்' },

  // 3. Welcome Drinks
  { id: 'wd-1', categoryId: 'welcomeDrinks', nameEn: 'Royal Wedding Fruit Punch', nameTa: 'ஃப்ரூட் பஞ்ச்', descEn: 'Exotic blend of pineapple, pomegranate, orange, and lime juices with chia seeds.', descTa: 'பழச்சாறுகளின் கலவையான ராயல் ஃப்ரூட் பஞ்ச்.', isSignature: true },
  { id: 'wd-2', categoryId: 'welcomeDrinks', nameEn: 'Fresh Strawberry Cooler', nameTa: 'ஸ்ட்ராபெர்ரி ஜூஸ்', descEn: 'Chilled natural mountain strawberry purée.', descTa: 'புத்துணர்ச்சியூட்டும் ஸ்ட்ராபெர்ரி ஜூஸ்.' },
  { id: 'wd-3', categoryId: 'welcomeDrinks', nameEn: 'Black Grape Nectar', nameTa: 'கிரேப் ஜூஸ்', descEn: 'Seedless black grape extraction with a hint of rock salt and mint.', descTa: 'கருப்பு திராட்சை சாறு.' },
  { id: 'wd-4', categoryId: 'welcomeDrinks', nameEn: 'Elaneer (Tender Coconut) Milkshake', nameTa: 'இளநீர் மில்க் ஷேக்', descEn: 'Velavan’s famous wedding cooler crafted from pure tender coconut pulp and thickened milk.', descTa: 'இளநீர் வழுக்கை மற்றும் குளிர்ந்த பாலில் தயாரான இளநீர் மில்க் ஷேக்.', badge: 'Crowd Favorite', isSignature: true },
  { id: 'wd-5', categoryId: 'welcomeDrinks', nameEn: 'Watermelon Mint Cooler', nameTa: 'மெலன் மிண்ட் ஜூஸ்', descEn: 'Hydrating fresh watermelon crushed with garden mint leaves and lemon.', descTa: 'தர்பூசணி மற்றும் புதினா கலந்த குளிர் பானம்.' },
  { id: 'wd-6', categoryId: 'welcomeDrinks', nameEn: 'Rich Chocolate Thickshake', nameTa: 'சாக்லேட் மில்க் ஷேக்', descEn: 'Decadent chocolate shake with vanilla swirl.', descTa: 'சுவையான சாக்லேட் மில்க் ஷேக்.' },
  { id: 'wd-7', categoryId: 'welcomeDrinks', nameEn: 'Black Currant / Jamun Cooler', nameTa: 'கருப்பு ஜூஸ் (நாவல் பழம்)', descEn: 'Deep crimson juice bursting with antioxidants.', descTa: 'நாவல் பழச் சாறு.' },
  { id: 'wd-8', categoryId: 'welcomeDrinks', nameEn: 'Nellikkai (Amla) Herbal Sarbath', nameTa: 'நெல்லிக்காய் சர்பத்', descEn: 'Traditional country gooseberry health cooler with honey and ginger.', descTa: 'தேன், இஞ்சி கலந்த ஆரோக்கிய நெல்லிக்காய் சர்பத்.' },
  { id: 'wd-9', categoryId: 'welcomeDrinks', nameEn: 'Nannari Root Sarbath with Sabja', nameTa: 'நன்னாரி சப்ஜா சர்பத்', descEn: 'Aromatic sarsaparilla root cooler with soaked basil seeds and freshly squeezed lime.', descTa: 'சப்ஜா விதைகள் கலந்த பாரம்பரிய நன்னாரி சர்பத்.' },
  { id: 'wd-10', categoryId: 'welcomeDrinks', nameEn: 'Madurai Heritage Goli Soda', nameTa: 'கோலி சோடா', descEn: 'Live nostalgic glass bottle marble soda counter (Panneer, Nannari, Orange, Lemon).', descTa: 'பன்னீர், நன்னாரி சுவைகளில் அசல் லைவ் கோலி சோடா.', badge: 'Live Stall', isLive: true },

  // 4. Idli & Morning Tiffin
  { id: 'id-1', categoryId: 'idliBreakfast', nameEn: 'Madurai Style Kothukari Idli', nameTa: 'மதுரை ஸ்டைல் கொத்துகறி இட்லி', descEn: 'Soft idlis shredded and tossed on tawa with spicy vegetable keema, onions, and curry leaves.', descTa: 'காய்கறி கீமா மசாலாவுடன் தவா கொத்து செய்யப்பட்ட மதுரை ஸ்பெஷல் இட்லி.', badge: 'Signature Tiffin', isSignature: true, isLive: true },
  { id: 'id-2', categoryId: 'idliBreakfast', nameEn: 'Malli Poo Steamed Idli', nameTa: 'இட்லி (மல்லிப்பூ இட்லி)', descEn: 'Ultra-soft, feather-light steamed rice cakes served steaming hot.', descTa: 'பஞ்சு போன்ற வெண்மையான மல்லிப்பூ இட்லி.' },
  { id: 'id-3', categoryId: 'idliBreakfast', nameEn: 'Elaneer (Tender Coconut) Idli', nameTa: 'இளநீர் இட்லி', descEn: 'Soft fermented batter infused with pure tender coconut water and ground malai.', descTa: 'இளநீர் கலந்து வார்க்கப்பட்ட மெதுவான இட்லி.', badge: 'Chef Special' },
  { id: 'id-4', categoryId: 'idliBreakfast', nameEn: 'Ghee Mini Podi Sambar Idli', nameTa: 'மினி இட்லி (நெய் பொடி சாம்பார்)', descEn: 'Bite-sized baby idlis soaked in bubbling shallot sambar and drenched in gun powder ghee.', descTa: 'சாம்பார் மற்றும் நெய் பொடியில் ஊறிய குட்டி மினி இட்லி.', isSignature: true },
  { id: 'id-5', categoryId: 'idliBreakfast', nameEn: 'Pepper Tossed Podi Idli', nameTa: 'பெப்பர் பொடி இட்லி', descEn: 'Cubed idlis pan-roasted with freshly crushed pepper and aromatic curry leaves.', descTa: 'மிளகு மற்றும் கறிவேப்பிலை மணக்கும் பொடி இட்லி.' },
  { id: 'id-6', categoryId: 'idliBreakfast', nameEn: 'Thatte Ghee Podi Idli', nameTa: 'தட்டு இட்லி', descEn: 'Large plate-steamed Karnataka style idli coated generously with homemade idli podi and cow ghee.', descTa: 'நெய் பொடி தடவிய பெரிய தட்டு இட்லி.' },
  { id: 'id-7', categoryId: 'idliBreakfast', nameEn: 'Malli (Fresh Coriander) Idli', nameTa: 'மல்லி இட்லி', descEn: 'Herbaceous light green idli ground with fresh coriander leaves and green chilies.', descTa: 'மல்லி தழை அரைத்து வார்க்கப்பட்ட நறுமண இட்லி.' },
  { id: 'id-8', categoryId: 'idliBreakfast', nameEn: 'Stuffed Vegetable Idli', nameTa: 'வெஜிடபிள் இட்லி', descEn: 'Steamed idli layered with spiced carrot, peas, and bean masala.', descTa: 'காய்கறி மசாலா பொதிந்த வெஜிடபிள் இட்லி.' },
  { id: 'id-9', categoryId: 'idliBreakfast', nameEn: 'Crispy Onion Medu Vada', nameTa: 'வெங்காய உளுந்து வடை', descEn: 'Fluffy, golden, doughnut-shaped black gram lentil fritters with crushed pepper and shallots.', descTa: 'மொறுமொறுப்பான வெங்காய மெது வடை.', isLive: true },
  { id: 'id-10', categoryId: 'idliBreakfast', nameEn: 'Authentic Ghee Ven Pongal', nameTa: 'வெண் பொங்கல்', descEn: 'Piping hot raw rice and yellow moong dal cooked to buttery softness with cashews, ginger, and cumin.', descTa: 'நெய், மிளகு, சீரகம், முந்திரி மணக்கும் பாரம்பரிய வெண் பொங்கல்.', isSignature: true },
  { id: 'id-11', categoryId: 'idliBreakfast', nameEn: 'Rava Ghee Pongal', nameTa: 'ரவா பொங்கல்', descEn: 'Silky roasted semolina pongal laden with ghee and pepper.', descTa: 'மணமணக்கும் நெய் ரவா பொங்கல்.' },
  { id: 'id-12', categoryId: 'idliBreakfast', nameEn: 'Steamed Idiyappam with Coconut Milk', nameTa: 'சூடான இடியாப்பம் & தேங்காய்ப்பால்', descEn: 'Delicate hand-pressed rice string hoppers served with sweet cardamom-infused coconut milk and stew.', descTa: 'சுடச்சுட இடியாப்பம், ஏலக்காய் தேங்காய்ப்பால் மற்றும் குருமா.', isSignature: true },
  { id: 'id-13', categoryId: 'idliBreakfast', nameEn: 'Wheat & Ragi Idiyappam', nameTa: 'கோதுமை & ராகி இடியாப்பம்', descEn: 'Wholesome nutritious millet and whole grain noodles.', descTa: 'உடலுக்கு ஆரோக்கியமான தானிய இடியாப்பம்.' },
  { id: 'id-14', categoryId: 'idliBreakfast', nameEn: 'Crispy Edge Flower Appam & Stew', nameTa: 'ஆப்பம் & வெஜிடபிள் ஸ்டூ', descEn: 'Fermented rice bowl hopper with lacy crispy borders and soft spongy center.', descTa: 'மொறுமொறு ஆப்பம் வித் தேங்காய்ப்பால் / காய்கறி ஸ்டூ.', isLive: true },
  { id: 'id-15', categoryId: 'idliBreakfast', nameEn: 'Chettinad Kara Kuzhi Paniyaram', nameTa: 'கார குழிப்பணியாரம்', descEn: 'Crispy outside, tender inside spiced dumplings with shallots and mustard tempering.', descTa: 'வெங்காயம், பச்சை மிளகாய் தாளித்த காரப் பணியாரம்.', isLive: true },
  { id: 'id-16', categoryId: 'idliBreakfast', nameEn: 'Chettinad Sweet Paal Paniyaram', nameTa: 'பால் பணியாரம்', descEn: 'Crispy golden urad dal spheres soaked in sweet cardamom coconut cream.', descTa: 'சுவையான செட்டிநாடு பால் பணியாரம்.' },
  { id: 'id-17', categoryId: 'idliBreakfast', nameEn: 'Assorted Flavoured Sevai', nameTa: 'சேவை வகைகள் (லெமன், தக்காளி, புதினா, மல்லி, பட்டர்)', descEn: 'Tossed steamed rice noodles in lemon, tomato, fresh mint, coriander, and mushroom seasonings.', descTa: 'எலுமிச்சை, தக்காளி, மல்லி, பட்டர் சேவை வகைகள்.' },
  { id: 'id-18', categoryId: 'idliBreakfast', nameEn: 'Poori with Potato Masala', nameTa: 'பூரி & கிழங்கு மசாலா (பாலக், சோனா, மேதி, பீட்ரூட் பூரி)', descEn: 'Puffed golden pooris with choices of Palak, Methi, and Beetroot alongside Madras potato masala.', descTa: 'உப்பலான கோதுமை பூரி மற்றும் ஹோட்டல் உருளைக்கிழங்கு மசாலா.', isLive: true },

  // 5. Dosas, Roasts & Uthappams (Live Tawa Counters)
  { id: 'ds-1', categoryId: 'dosaRoast', nameEn: 'Pure Ghee Golden Roast Dosa', nameTa: 'கீ ரோஸ்ட் (நெய் ரோஸ்ட்)', descEn: 'Paper-thin golden crisp cone roast fried exclusively with aromatic cow ghee.', descTa: 'மொறுமொறுப்பான கோல்டன் நெய் ரோஸ்ட்.', badge: 'All-Time Classic', isSignature: true, isLive: true },
  { id: 'ds-2', categoryId: 'dosaRoast', nameEn: 'Karnataka Mysore Masala Roast', nameTa: 'கர்நாடகா மைசூர் மசாலா ரோஸ்ட்', descEn: 'Crisp crepe smeared with spicy red chili garlic paste and loaded with buttery potato mash.', descTa: 'சிவப்பு காரச் சட்னி தடவி மசாலா வைத்த மைசூர் மசாலா தோசை.', isLive: true },
  { id: 'ds-3', categoryId: 'dosaRoast', nameEn: 'Crispy Cauliflower Roast', nameTa: 'காலிபிளவர் ரோஸ்ட்', descEn: 'Stuffed with spiced, golden wok-tossed cauliflower mince.', descTa: 'காலிபிளவர் மசாலா பொதிந்த ரோஸ்ட் தோசை.', isLive: true },
  { id: 'ds-4', categoryId: 'dosaRoast', nameEn: 'Chettinad Mushroom Roast', nameTa: 'செட்டிநாடு காளான் ரோஸ்ட்', descEn: 'Filled with spicy, freshly roasted black pepper button mushroom sukka.', descTa: 'மிளகு காளான் சுக்கா வைத்த காளான் ரோஸ்ட்.', isLive: true },
  { id: 'ds-5', categoryId: 'dosaRoast', nameEn: 'Chettinad Spicy Kara Dosa', nameTa: 'செட்டிநாடு கார தோசை', descEn: 'Tawa-toasted dosa generously coated with fiery shallot and garlic kara paste.', descTa: 'சின்ன வெங்காய கார மசாலா தோசை.', isLive: true },
  { id: 'ds-6', categoryId: 'dosaRoast', nameEn: 'Tangy Tomato Butter Dosa', nameTa: 'தக்காளி பட்டர் தோசை', descEn: 'Crisp dosa layered with rich country tomato reduction and melted butter.', descTa: 'தக்காளி விழுதும் வெண்ணெயும் மணக்கும் தோசை.', isLive: true },
  { id: 'ds-7', categoryId: 'dosaRoast', nameEn: 'Cheese Capsicum Corn Dosa', nameTa: 'சீஸ் கேப்சிகம் கார்ன் தோசை', descEn: 'Children’s favourite loaded with shredded mozzarella, sweet corn, and crisp bell peppers.', descTa: 'சீஸ் மற்றும் குடைமிளகாய் தூவிய நவீனம்.', isLive: true },
  { id: 'ds-8', categoryId: 'dosaRoast', nameEn: 'Lentil Paruppu Adai Dosa', nameTa: 'பருப்பு அடை தோசை வித் அவியல்', descEn: 'High-protein multi-lentil coarse batter pancake served with traditional coconut avial and jaggery.', descTa: 'கடலைப்பருப்பு, துவரம்பருப்பு அடை தோசை வித் அவியல் மற்றும் வெல்லம்.', badge: 'Traditional', isSignature: true, isLive: true },
  { id: 'ds-9', categoryId: 'dosaRoast', nameEn: 'Andhra Moong Dal Pesarattu', nameTa: 'ஆந்திரா பெசரட்டு தோசை', descEn: 'Whole green gram crepe cooked crisp with upma stuffing and ginger allam pachadi.', descTa: 'ஆந்திரா பாணி பாசிப்பயறு பெசரட்டு தோசை.', isLive: true },
  { id: 'ds-10', categoryId: 'dosaRoast', nameEn: 'Veg Keema Kari Dosa', nameTa: 'வெஜ் கீமா கறி தோசை', descEn: 'Madurai street-style thick double-layered dosa topped with plant-based spicy soya mince and shallots.', descTa: 'மதுரை சிம்மக்கல் பாணி வெஜ் கறி தோசை.', badge: 'Madurai Special', isSignature: true, isLive: true },
  { id: 'ds-11', categoryId: 'dosaRoast', nameEn: 'Nutritious Kambu (Millet) Dosa', nameTa: 'கம்பு தோசை', descEn: 'Healthy pearl millet ferment crisp crepe.', descTa: 'உடலுக்கு குளிர்ச்சியூட்டும் பாரம்பரிய கம்பு தோசை.' },
  { id: 'ds-12', categoryId: 'dosaRoast', nameEn: 'Paneer Bhurji Stuffed Dosa', nameTa: 'பன்னீர் பூர்ஜி தோசை', descEn: 'Tawa-scrambled malai paneer seasoned with turmeric, cumin, and coriander.', descTa: 'பன்னீர் மசாலா நிரப்பப்பட்ட தோசை.', isLive: true },
  { id: 'ds-13', categoryId: 'dosaRoast', nameEn: 'Schezwan & Chinese Noodles Dosa', nameTa: 'சைனீஸ் நூடுல்ஸ் தோசை & செஸ்வான் தோசை', descEn: 'Indo-Chinese wedding live counter attraction featuring wok-tossed hakka noodles on dosa.', descTa: 'சைனீஸ் நூடுல்ஸ் மற்றும் செஸ்வான் சாஸ் தோசை.', isLive: true },
  { id: 'ds-14', categoryId: 'dosaRoast', nameEn: 'Ghee Podi Uthappam', nameTa: 'பூண்டு இட்லி பொடி ஊத்தப்பம்', descEn: 'Thick, spongy rice cake crusted with spicy garlic gun powder and hot melted ghee.', descTa: 'பூண்டு பொடி மற்றும் நெய் மணக்கும் தடிமனான ஊத்தப்பம்.', isLive: true },
  { id: 'ds-15', categoryId: 'dosaRoast', nameEn: 'Carrot Onion Coriander Uthappam', nameTa: 'கேரட் ஆனியன் மல்லி ஊத்தப்பம்', descEn: 'Soft uthappam crowned with finely minced shallots, grated sweet carrots, and cilantro.', descTa: 'சின்ன வெங்காயம், கேரட், மல்லி தூவிய மெதுவான ஊத்தப்பம்.', isLive: true },

  // 6. Biryani & Pulaos
  { id: 'br-1', categoryId: 'biryaniPulao', nameEn: 'Special Veg Mutton Dum Biryani', nameTa: 'ஸ்பெஷல் வெஜ் மட்டன் தம் பிரியாணி', descEn: 'Fragrant Seeraga Samba rice dum-cooked with spiced plant-protein chunks, fresh mint, and fried onions.', descTa: 'சீரக சம்பா அரிசியில் அசல் மட்டன் சுவையில் தயாரான வெஜ் தம் பிரியாணி.', badge: 'Grand Wedding Hit', isSignature: true },
  { id: 'br-2', categoryId: 'biryaniPulao', nameEn: 'Karippala (Raw Jackfruit) Biryani', nameTa: 'கறிப்பலா (பலாக்காய்) பிரியாணி', descEn: 'Ancient Kongu delicacy prepared using tender raw baby jackfruit pieces that melt like meat.', descTa: 'கொங்கு மண்டலத்தின் பாரம்பரிய பலாக்காய் தம் பிரியாணி.', badge: 'Kongu Heritage', isSignature: true },
  { id: 'br-3', categoryId: 'biryaniPulao', nameEn: 'Dindigul Mushroom Biryani', nameTa: 'திண்டுக்கல் காளான் பிரியாணி', descEn: 'Aromatic Seeraga Samba short grain rice infused with whole spices and fresh wild button mushrooms.', descTa: 'திண்டுக்கல் பாணி சீரக சம்பா காளான் பிரியாணி.' },
  { id: 'br-4', categoryId: 'biryaniPulao', nameEn: 'Ambur Style Seeraga Samba Veg Biryani', nameTa: 'ஆம்பூர் வெஜ் தம் பிரியாணி', descEn: 'Mildly spiced, dried red chili paste and curd based Seeraga Samba biryani.', descTa: 'ஆம்பூர் பாரம்பரிய வெஜ் பிரியாணி.' },
  { id: 'br-5', categoryId: 'biryaniPulao', nameEn: 'Royal Paneer Dum Biryani', nameTa: 'ராயல் பன்னீர் தம் பிரியாணி', descEn: 'Marinated paneer cubes layered with long-grain Basmati, saffron, and browned shallots.', descTa: 'நெய் வறுத்த பன்னீர் மற்றும் பாசுமதி அரிசி பிரியாணி.' },
  { id: 'br-6', categoryId: 'biryaniPulao', nameEn: 'Kashmiri Green Peas Pulao', nameTa: 'பீஸ் புலாவ்', descEn: 'Sweet tender green peas gently simmered in whole-spice ghee scented Basmati.', descTa: 'மணமணக்கும் பட்டாணி நெய் புலாவ்.' },
  { id: 'br-7', categoryId: 'biryaniPulao', nameEn: 'Fresh Coriander Herb Biryani', nameTa: 'மல்லி பிரியாணி', descEn: 'Refreshing mint and coriander green masala biryani.', descTa: 'புதினா, மல்லி வாசனை நிறைந்த பிரியாணி.' },
  { id: 'br-8', categoryId: 'biryaniPulao', nameEn: 'Sprouted Green Gram Pulao', nameTa: 'முளைகட்டிய பயறு பிரியாணி', descEn: 'Wholesome nutritious sprouted moong beans tossed with aromatic herbs.', descTa: 'ஆரோக்கியமான முளைகட்டிய பயறு சாதம்.' },

  // 7. Starters & Finger Foods
  { id: 'st-1', categoryId: 'starters', nameEn: 'Crunchy Veg Cutlet', nameTa: 'வெஜ் கட்லெட்', descEn: 'Breaded and golden fried cutlets packed with spiced beetroot, carrots, and potatoes.', descTa: 'மொறுமொறுப்பான கல்யாண வெஜ் கட்லெட்.' },
  { id: 'st-2', categoryId: 'starters', nameEn: 'Crispy Veg Spring Rolls', nameTa: 'வெஜ் ஸ்பிரிங் ரோல்', descEn: 'Thin pastry cigars stuffed with wok-tossed cabbage, carrots, and sweet chili relish.', descTa: 'சீன பாணி மொறுமொறு வெஜ் ஸ்பிரிங் ரோல்.' },
  { id: 'st-3', categoryId: 'starters', nameEn: 'Sweet Corn Cutlet', nameTa: 'ஸ்வீட் கார்ன் கட்லெட்', descEn: 'Golden crumbed patties filled with juicy American sweet corn kernels.', descTa: 'ஸ்வீட் கார்ன் கட்லெட்.' },
  { id: 'st-4', categoryId: 'starters', nameEn: 'Spicy Paneer Lollipops', nameTa: 'பன்னீர் லாலிபாப்', descEn: 'Skewered marinated cottage cheese balls rolled in crispy crumbs and fried.', descTa: 'சுவையான பன்னீர் லாலி பாப்.', badge: 'Kids Favorite' },
  { id: 'st-5', categoryId: 'starters', nameEn: 'Crispy Gobi 65 (Cauliflower Chilli)', nameTa: 'காலிபிளவர் சில்லி (கோபி 65)', descEn: 'Florets coated with crushed ginger, garlic, red chilies, and curry leaves fried to a crunch.', descTa: 'கறிவேப்பிலை மணக்கும் காலிபிளவர் 65.', isSignature: true, isLive: true },
  { id: 'st-6', categoryId: 'starters', nameEn: 'Melted Cheese Corn Popper Balls', nameTa: 'சீஸ் கார்ன் பால்ஸ்', descEn: 'Golden orbs bursting with molten cheese and crushed corn.', descTa: 'சீஸ் நிறைந்த கான் பால்ஸ்.' },
  { id: 'st-7', categoryId: 'starters', nameEn: 'Veg Pallipalayam Roast', nameTa: 'வெஜ் மட்டன் பள்ளிபாளையம் வறுவல்', descEn: 'Kongu style shallow-roast tempered with abundant shallots, dried red chilies, and fresh coconut slivers.', descTa: 'கொங்கு பாணி தேங்காய் கீற்றுடன் கூடிய பள்ளிபாளையம் வறுவல்.', badge: 'Kongu Classic', isSignature: true },
  { id: 'st-8', categoryId: 'starters', nameEn: 'Crispy Baby Corn 65', nameTa: 'பேபிகார்ன் சில்லி', descEn: 'Tender babycorn spears fried in south Indian spice batter.', descTa: 'மொறுமொறு பேபிகார்ன் 65.' },
  { id: 'st-9', categoryId: 'starters', nameEn: 'Kerala Nendran Raw Banana Chips', nameTa: 'வாழைக்காய் சிப்ஸ் & நார்த்தங்காய் சிப்ஸ்', descEn: 'Wafer-thin plantain chips fried in pure coconut oil with sea salt.', descTa: 'தேங்காய் எண்ணெயில் பொரித்த மொறுமொறு வாழைக்காய் சிப்ஸ்.' },

  // 8. Rotis, Parottas & Breads
  { id: 'rt-1', categoryId: 'rotisBreads', nameEn: 'Hand-Tossed Rumali Roti', nameTa: 'ருமாலி ரொட்டி', descEn: 'Paper-thin, handkerchief-soft bread baked on an inverted heated dome kadai.', descTa: 'மெல்லிய கைக்குட்டை போன்ற ருமாலி ரொட்டி.', badge: 'Live Counter', isLive: true },
  { id: 'rt-2', categoryId: 'rotisBreads', nameEn: 'Madurai Bun Parotta', nameTa: 'பன் புரோட்டா', descEn: 'Fluffy, flaky, multi-layered coiled dough bun deep-roasted to golden crispness.', descTa: 'மதுரை பாரம்பரிய மொறுமொறு பன் புரோட்டா.', badge: 'Madurai Hit', isSignature: true, isLive: true },
  { id: 'rt-3', categoryId: 'rotisBreads', nameEn: 'Madurai Veg Kothu Parotta', nameTa: 'மதுரை வெஜ் கொத்து புரோட்டா', descEn: 'Shredded parotta hammered on high-heat tawa with spicy salna, onions, and curry leaves.', descTa: 'தவா சத்தத்துடன் சுடச்சுட கொத்தப்படும் வெஜ் புரோட்டா.', isLive: true },
  { id: 'rt-4', categoryId: 'rotisBreads', nameEn: 'Paneer Kothu Parotta', nameTa: 'பன்னீர் கொத்து புரோட்டா', descEn: 'Street-style kothu parotta enriched with malai paneer cubes.', descTa: 'பன்னீர் துண்டுகள் கலந்த கொத்து புரோட்டா.', isLive: true },
  { id: 'rt-5', categoryId: 'rotisBreads', nameEn: 'Flaky Kerala Malabar Parotta', nameTa: 'மலபார் புரோட்டா', descEn: 'Spiral layered flatbread soft on the inside with delicate flaky crust.', descTa: 'மெதுவான அடுக்கு மலபார் புரோட்டா.', isLive: true },
  { id: 'rt-6', categoryId: 'rotisBreads', nameEn: 'Clay Oven Tandoori Roti', nameTa: 'தந்தூரி ரொட்டி', descEn: 'Whole wheat flatbread baked inside traditional clay tandoor oven.', descTa: 'தந்தூரி அடுப்பில் சுடப்பட்ட கோதுமை ரொட்டி.' },
  { id: 'rt-7', categoryId: 'rotisBreads', nameEn: 'Soft Butter Phulka', nameTa: 'புல்கா (பட்டர் புல்கா)', descEn: 'Oil-free puffed whole wheat rounds brushed with butter.', descTa: 'எண்ணெய் இல்லா மென்மையான புல்கா.' },

  // 9. Gravies & Curries
  { id: 'gr-1', categoryId: 'graviesCurries', nameEn: 'Paneer Butter Masala', nameTa: 'பன்னீர் பட்டர் மசாலா', descEn: 'Succulent malai paneer cubes bathed in silky, slow-cooked cashew and tomato cream gravy.', descTa: 'வெண்ணெய் மற்றும் முந்திரி விழுதில் செய்த ரிச் பன்னீர் பட்டர் மசாலா.', badge: 'Bestseller', isSignature: true },
  { id: 'gr-2', categoryId: 'graviesCurries', nameEn: 'Kadai Paneer', nameTa: 'கடாய் பன்னீர்', descEn: 'Cottage cheese and crunchy capsicum tossed in coarsely pounded coriander seed masala.', descTa: 'குடைமிளகாய் நறுமண கடாய் பன்னீர்.' },
  { id: 'gr-3', categoryId: 'graviesCurries', nameEn: 'Aloo Gobi Matar Masala', nameTa: 'ஆலு கோபி மட்டர் மசாலா', descEn: 'Classic homestyle combination of potatoes, cauliflower, and green peas.', descTa: 'உருளை, காலிபிளவர், பட்டாணி மசாலா.' },
  { id: 'gr-4', categoryId: 'graviesCurries', nameEn: 'Chettinad White Vegetable Kurma', nameTa: 'செட்டிநாடு வெள்ளை வெஜிடபிள் குருமா', descEn: 'Rich coconut, poppy seed, and cashew paste kurma studded with diced seasonal vegetables.', descTa: 'தேங்காய்ப்பால் மற்றும் முந்திரி கலந்த செட்டிநாடு வெள்ளை குருமா.', isSignature: true },
  { id: 'gr-5', categoryId: 'graviesCurries', nameEn: 'Baby Corn & Mushroom Pepper Masala', nameTa: 'பேபி கார்ன் மஷ்ரூம் மிளகு மசாலா', descEn: 'Savory combination of fresh mushrooms and crunchy babycorn in spiced onion-tomato gravy.', descTa: 'பேபிகார்ன், காளான் மிளகு மசாலா.' },
  { id: 'gr-6', categoryId: 'graviesCurries', nameEn: 'Madras Roadside Thattukada Channa Masala', nameTa: 'ரோட்டுக் கடை சன்னா மசாலா', descEn: 'Tangy, deeply spiced chickpeas simmered with roasted spices and raw onions.', descTa: 'தட்டுக் கடை ஸ்டைல் காரசார கொண்டைக்கடலை சன்னா.' },
  { id: 'gr-7', categoryId: 'graviesCurries', nameEn: 'Vazhaipoo (Banana Blossom) Veg Meen Kuzhambu', nameTa: 'வாழைப்பூ சைவ மீன் குழம்பு', descEn: 'Banana blossom patties simmered in fiery tamarind and shallot fish-curry style gravy.', descTa: 'வாழைப்பூவில் செய்த அசல் சைவ மீன் குழம்பு.', badge: 'Chef Secret', isSignature: true },
  { id: 'gr-8', categoryId: 'graviesCurries', nameEn: 'Paneer Tikka Masala', nameTa: 'பன்னீர் டிக்கா மசாலா', descEn: 'Tandoor-charred cottage cheese cubes in spiced smoky red makhani reduction.', descTa: 'தந்தூரி பன்னீர் டிக்கா மசாலா.' },

  // 10. Chutneys, Sambars & Kuzhambus
  { id: 'cs-1', categoryId: 'chutneysSambars', nameEn: 'Chinna Vengayam (Shallots) Sambar', nameTa: 'சின்ன வெங்காய சாம்பார்', descEn: 'Aromatic Tamil feast sambar brewed with handpicked pearl shallots, drumsticks, and freshly ground coriander-cumin roast.', descTa: 'மணமணக்கும் சின்ன வெங்காயம் மற்றும் முருங்கைக்காய் கல்யாண சாம்பார்.', badge: 'Feast Pride', isSignature: true },
  { id: 'cs-2', categoryId: 'chutneysSambars', nameEn: 'Classic Coconut Chutney', nameTa: 'தேங்காய் சட்னி', descEn: 'Freshly grated coconut ground with green chilies, roasted gram, and crackling mustard.', descTa: 'சுவையான தேங்காய் சட்னி.' },
  { id: 'cs-3', categoryId: 'chutneysSambars', nameEn: 'Spicy Country Tomato Kara Chutney', nameTa: 'தக்காளி காரச் சட்னி', descEn: 'Fiery red chutney cooked with ripe tomatoes, shallots, and whole red chilies.', descTa: 'நாட்டுக் காய்கறி தக்காளி காரச் சட்னி.' },
  { id: 'cs-4', categoryId: 'chutneysSambars', nameEn: 'Fresh Coriander (Malli) Chutney', nameTa: 'மல்லி சட்னி', descEn: 'Bright green refreshing cilantro dip with tamarind and green chilies.', descTa: 'பச்சை மல்லி தழை சட்னி.' },
  { id: 'cs-5', categoryId: 'chutneysSambars', nameEn: 'Yellow Pumpkin (Arasaanikkai) Chutney', nameTa: 'அரசாணிக்காய் சட்னி', descEn: 'Traditional heirloom pumpkin chutney with mild sweetness and roasted lentils.', descTa: 'பாரம்பரிய அரசாணிக்காய் சட்னி.', badge: 'Rare Recipe' },
  { id: 'cs-6', categoryId: 'chutneysSambars', nameEn: 'Velavan Signature Roasted Garlic Chutney', nameTa: 'பூண்டு சட்னி & பூண்டு தேங்காய் பொடி', descEn: 'Slow-roasted country garlic cloves pounded with dry red chilies and sesame oil.', descTa: 'நல்லெண்ணெய் மணக்கும் அசல் பூண்டு சட்னி.' },
  { id: 'cs-7', categoryId: 'chutneysSambars', nameEn: 'Ennai Kathirikai Puli Kuzhambu', nameTa: 'எண்ணெய் கத்தரி புளிக்குழம்பு', descEn: 'Baby brinjals slit and cooked in rich sesame oil with roasted masala and aged tamarind.', descTa: 'நல்லெண்ணெயில் வதக்கிய செட்டிநாடு எண்ணெய் கத்தரிக்காய் குழம்பு.', isSignature: true },
  { id: 'cs-8', categoryId: 'chutneysSambars', nameEn: 'Chettinad Poondu (Garlic) Kuzhambu', nameTa: 'செட்டிநாடு பூண்டு குழம்பு', descEn: 'Whole pods of garlic simmered in a dark, peppery, tangy curry.', descTa: 'மருத்துவ குணம் கொண்ட காரசார பூண்டு குழம்பு.' },
  { id: 'cs-9', categoryId: 'chutneysSambars', nameEn: 'Paruppu Urundai Kuzhambu', nameTa: 'பருப்பு உருண்டை குழம்பு', descEn: 'Steamed spiced lentil dumplings simmered in savory tamarind gravy.', descTa: 'துவரம்பருப்பு, கடலைப்பருப்பு உருண்டை குழம்பு.' },
  { id: 'cs-10', categoryId: 'chutneysSambars', nameEn: 'Manathakkali Vatha Kuzhambu', nameTa: 'மணத்தக்காளி வத்தல் கெட்டிக்குழம்பு', descEn: 'Sun-dried black nightshade berries sautéed in gingelly oil with thick tangy sauce.', descTa: 'மணத்தக்காளி வத்தல் கெட்டிக்குழம்பு.' },
  { id: 'cs-11', categoryId: 'chutneysSambars', nameEn: 'Traditional Mor Kuzhambu with Vada', nameTa: 'மோர்க்குழம்பு வித் ஆமை வடை', descEn: 'Whisked sour curd tempered with coconut, cumin, ginger, and turmeric, poured over crispy lentil vadas.', descTa: 'ஆமை வடை ஊறவைத்த மங்களகரமான மோர்க்குழம்பு.', badge: 'Traditional' },

  // 11. Rice & Rasam Varieties
  { id: 'rr-1', categoryId: 'riceRasam', nameEn: 'Claypot Curd Rice with Pomegranate', nameTa: 'மாதுளை மண்பானை தயிர் சாதம்', descEn: 'Slow-set curd rice prepared in terracotta pots, garnished with fresh pomegranate pearls, grapes, and green chili tadka.', descTa: 'மண்பானையில் வைத்து தயார் செய்யப்பட்ட மாதுளை தயிர்சாதம்.', badge: 'Banqueting Pride', isSignature: true },
  { id: 'rr-2', categoryId: 'riceRasam', nameEn: 'Traditional Paruppu & Ghee Sadam', nameTa: 'நெய் பருப்பு சாதம்', descEn: 'First course of South Indian wedding feasts; piping hot steamed rice topped with boiled toor dal and melted cow ghee.', descTa: 'கல்யாண சாப்பாட்டின் முதல் மரியாதை: சூடான பருப்பு சாதம் & நெய்.', isSignature: true },
  { id: 'rr-3', categoryId: 'riceRasam', nameEn: 'Kambu & Thinai Millet Curd Rice', nameTa: 'கம்பு & தினை தயிர்சாதம்', descEn: 'Ancient grain curd preparations offering cooling nourishment.', descTa: 'சத்துக்கள் மிகுந்த கம்பு மற்றும் தினை தயிர் சாதம்.' },
  { id: 'rr-4', categoryId: 'riceRasam', nameEn: 'Traditional Mysore Rasam', nameTa: 'மைசூர் ரசம்', descEn: 'Rich, aromatic rasam brewed with fresh roasted coconut and proprietary Mysore spice blend.', descTa: 'தேங்காய் வறுத்து அரைத்த மணமணக்கும் மைசூர் ரசம்.' },
  { id: 'rr-5', categoryId: 'riceRasam', nameEn: 'Spicy Pepper Cumin Rasam', nameTa: 'மிளகு சீரக ரசம்', descEn: 'Digestive elixir brewed with cracked Tellicherry black pepper, cumin seeds, and crushed garlic.', descTa: 'செரிமானத்தை தூண்டும் மிளகு சீரக ரசம்.' },
  { id: 'rr-6', categoryId: 'riceRasam', nameEn: 'Kollu (Horse Gram) Herbal Rasam', nameTa: 'கொள்ளு ரசம்', descEn: 'Rustic herbal broth extracted from boiled horsegram.', descTa: 'கொங்கு மண்டல மருத்துவ கொள்ளு ரசம்.' },
  { id: 'rr-7', categoryId: 'riceRasam', nameEn: 'Mudakathan & Thoothuvalai Herbal Rasam', nameTa: 'முடக்கத்தான் & தூதுவளை ரசம்', descEn: 'Traditional medicinal leaves extracted for wedding feasting wellness.', descTa: 'பாரம்பரிய மூலிகை ரச வகைகள்.' },

  // 12. Payasam & Desserts
  { id: 'py-1', categoryId: 'payasamDesserts', nameEn: 'Tender Coconut & Nungu Payasam', nameTa: 'ஸ்பெஷல் இளநீர் நுங்கு பாயாசம்', descEn: 'Velavan’s iconic signature dessert; chilled thickened milk loaded with diced palmyra palm fruit (nungu) and tender coconut flesh.', descTa: 'இளநீர் வழுக்கை மற்றும் பனை நுங்கு கலந்த வேலவன் ஸ்பெஷல் பாயாசம்.', badge: 'Velavan Signature', isSignature: true },
  { id: 'py-2', categoryId: 'payasamDesserts', nameEn: 'Kerala Ada Pradhaman', nameTa: 'அடை பிரதமன் பாயாசம்', descEn: 'Steamed rice pasta sheets simmered in dark coconut jaggery syrup and roasted coconut flakes.', descTa: 'தேங்காய்ப்பால், வெல்லம் சேர்த்த அசல் அடை பிரதமன்.' },
  { id: 'py-3', categoryId: 'payasamDesserts', nameEn: 'Moong Dal (Pasi Paruppu) Payasam', nameTa: 'பாசிப்பருப்பு பாயாசம்', descEn: 'Roasted yellow lentils cooked in thick coconut milk and organic palm jaggery.', descTa: 'சுவையான நாட்டு வெல்ல பாசிப்பருப்பு பாயாசம்.' },
  { id: 'py-4', categoryId: 'payasamDesserts', nameEn: 'Ripe Jackfruit (Chakka) Payasam', nameTa: 'பலாப்பழ பாயாசம்', descEn: 'Golden ripe jackfruit preserve cooked with ghee, cashew nuts, and cardamom.', descTa: 'தேன்கூடு பலாப்பழ நறுமண பாயாசம்.', badge: 'Seasonal' },
  { id: 'py-5', categoryId: 'payasamDesserts', nameEn: 'Traditional Rich Paal Payasam', nameTa: 'பால் பாயாசம்', descEn: 'Slow-reduced cow milk with broken Govindobhog rice and saffron.', descTa: 'அம்பலப்புழா பாணி மணமணக்கும் பால் பாயாசம்.' },
  { id: 'py-6', categoryId: 'payasamDesserts', nameEn: 'Hot Chocolate Brownie with Vanilla Ice Cream', nameTa: 'ஹாட் சாக்லேட் பிரவுனி & வெண்ணிலா ஐஸ்கிரீம்', descEn: 'Warm fudge brownie topped with premium vanilla bean ice cream and hot chocolate drizzle.', descTa: 'சூடான சாக்லேட் பிரவுனி மற்றும் வெண்ணிலா ஐஸ்கிரீம்.', badge: 'Live Parlour', isLive: true },
  { id: 'py-7', categoryId: 'payasamDesserts', nameEn: 'Special Honey Nut Ice Cream Sundae', nameTa: 'ஸ்பெஷல் ஹனி நட்ஸ் ஐஸ்கிரீம்', descEn: 'Creamy gourmet ice cream topped with roasted almond pralines and wild forest honey.', descTa: 'தேன் மற்றும் வறுத்த நட்ஸ் கலந்த ஐஸ்கிரீம்.' },

  // 13. Feast Vegetables & Kootu
  { id: 'lv-1', categoryId: 'lunchVegetables', nameEn: 'Traditional Tamil Avial', nameTa: 'அவியல் (நாட்டுக்காய் அவியல்)', descEn: 'Thirteen country vegetables gently steam-cooked in yogurt and freshly ground coconut-cumin-green chili paste.', descTa: 'தேங்காய் எண்ணெய் மணக்கும் பாரம்பரிய கல்யாண அவியல்.', badge: 'Feast Essential', isSignature: true },
  { id: 'lv-2', categoryId: 'lunchVegetables', nameEn: 'Crispy Seppankizhangu Roast', nameTa: 'சேப்பங்கிழங்கு வறுவல்', descEn: 'Taro root boiled, sliced, and slow-roasted on cast iron tawa until shatteringly crisp.', descTa: 'மொறுமொறுப்பான கல்யாண சேப்பங்கிழங்கு வறுவல்.', isSignature: true },
  { id: 'lv-3', categoryId: 'lunchVegetables', nameEn: 'Crispy Vendakkai (Okra) Poriyal', nameTa: 'வெண்டைக்காய் பொரியல்', descEn: 'Thinly sliced tender ladies finger fried non-sticky with coconut shreds.', descTa: 'சுவையான வெண்டைக்காய் பொரியல்.' },
  { id: 'lv-4', categoryId: 'lunchVegetables', nameEn: 'Vazhaithandu & Vazhaipoo Poriyal', nameTa: 'வாழைத்தண்டு & வாழைப்பூ பொரியல்', descEn: 'Traditional dietary plantain stem and flower tossed with mustard, shallots, and fresh grated coconut.', descTa: 'சத்துக்கள் மிகுந்த வாழைத்தண்டு மற்றும் வாழைப்பூ பொரியல்.' },
  { id: 'lv-5', categoryId: 'lunchVegetables', nameEn: 'Crispy Bitter Gourd (Pavakkai) Ring Roast', nameTa: 'பாகற்காய் ரோஸ்ட்', descEn: 'Wafer-thin bitter gourd crisps seasoned with tangy amchur and chili without any bitterness.', descTa: 'கசப்பே தெரியாத மொறுமொறு பாகற்காய் சிப்ஸ் ரோஸ்ட்.' },
  { id: 'lv-6', categoryId: 'lunchVegetables', nameEn: 'White Pumpkin Dal Kootu (Poosani Kootu)', nameTa: 'பூசணி கடலைப்பருப்பு கூட்டு', descEn: 'Cooling ash gourd cubes simmered with chana dal, cumin, and coconut paste.', descTa: 'பாரம்பரிய பூசணி கடலைப்பருப்பு கூட்டு.' },
  { id: 'lv-7', categoryId: 'lunchVegetables', nameEn: 'Keerai Kootu (Organic Greens)', nameTa: 'கீரை கூட்டு', descEn: 'Tender farm spinach cooked with moong dal and tempered with cumin.', descTa: 'ஆரோக்கியமான மணத்தக்காளி / சிறு கீரை கூட்டு.' },

  // 14. Pickles, Beverages & Paan
  { id: 'bp-1', categoryId: 'beveragesPan', nameEn: 'Traditional Mango Ginger (Maa Inji) Pickle', nameTa: 'மா இஞ்சி ஊறுகாய்', descEn: 'Crunchy white mango-ginger root preserved in lemon juice and green chili brine.', descTa: 'செரிமானம் தரும் அசல் மா இஞ்சி ஊறுகாய்.', badge: 'Traditional' },
  { id: 'bp-2', categoryId: 'beveragesPan', nameEn: 'Tender Baby Mango (Vadu Mangai) Pickle', nameTa: 'வடுமாங்காய் ஊறுகாய்', descEn: 'Rare tiny whole raw mangoes preserved in rock salt and red chili oil brine.', descTa: 'பாரம்பரிய கல்யாண வடுமாங்காய் ஊறுகாய்.', isSignature: true },
  { id: 'bp-3', categoryId: 'beveragesPan', nameEn: 'Tangy Inji Puli Pickle', nameTa: 'இஞ்சிப்புளி ஊறுகாய்', descEn: 'Sweet, sour, and fiery ginger relish simmered with jaggery and tamarind.', descTa: 'இஞ்சி, வெல்லம், புளி கலந்த பாரம்பரிய இஞ்சிப்புளி.' },
  { id: 'bp-4', categoryId: 'beveragesPan', nameEn: 'Saffron Badam Milk (Hot / Chilled)', nameTa: 'குங்குமப்பூ பாதாம் பால் (சூடான / குளிர்ந்த)', descEn: 'Rich cow milk simmered with blanched almond paste, cardamom, and Kashmiri saffron strands.', descTa: 'குங்குமப்பூ, பாதாம் நட்ஸ் கலந்த சூடான பாதாம் பால்.' },
  { id: 'bp-5', categoryId: 'beveragesPan', nameEn: 'Herbal Sukku Paal (Dry Ginger Milk)', nameTa: 'சுக்குப்பால் & பனங்கற்கண்டு பால்', descEn: 'Traditional herbal night-cap milk flavored with dried ginger and palm sugar crystals.', descTa: 'உடலுக்கு இதமான சுக்குப்பால் மற்றும் பனங்கற்கண்டு பால்.' },
  { id: 'bp-6', categoryId: 'beveragesPan', nameEn: 'Kumbakonam Degree Filter Coffee', nameTa: 'கும்பகோணம் டிகிரி பில்டர் காபி', descEn: 'Freshly decocted chicory blend served frothy in authentic brass davarah and tumblers.', descTa: 'பித்தளை டபரா செட்டில் நுரை பொங்க பரிமாறப்படும் டிகிரி காபி.', badge: 'Live Counter', isSignature: true, isLive: true },
  { id: 'bp-7', categoryId: 'beveragesPan', nameEn: 'Royal Sweet Paan / Vetrilai Pakku', nameTa: 'இனிப்பு பீடா & தாம்பூலம்', descEn: 'Calcutta betel leaf parcel filled with gulkand, sweet fennel, dates, and fragrant spices.', descTa: 'குல்கந்து, நறுமண மசாலாக்கள் நிறைந்த அரச திருமண இனிப்பு பீடா.', badge: 'Wedding Finish' },
]
