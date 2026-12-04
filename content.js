/**
 * Chandan Cottage + Alpine Fork
 * Editable content data
 */

export const contentConfig = {
  booking: {
    enquiryMessage: 'If WhatsApp does not open, use this link. Review your enquiry and tap Send to submit it:',
    invalidDateMessage: 'Please choose a check-out date after your check-in date.',
    pastDateMessage: 'Please choose dates from today onwards.',
    configuredMessage: 'Your dates are ready. Continue through the booking channel to complete your enquiry.'
  }
};

export const menuData = [
  { category: 'Hot beverages', items: [['Hot Milk',80],['Black Tea',40],['Milk Tea',50],['Black Coffee',60],['Milk Coffee',80],['Green Tea',80],['Lemon Tea',50],['Ginger Lemon Tea',80],['Ginger Lemon Honey Tea',100],['Hot Chocolate',100]] },
  { category: 'Cold beverages', items: [['Mineral Water (1L)',20],['Fresh Lime Soda',80],['Lassi (sweet/salted)',120],['Cold Coffee',150],['Banana Shake',180],['Chocolate Shake',180]] },
  { category: 'Starters', items: [['French Fries',150],['Masala Papad (2pcs)',120],['Masala Peanuts',150],['Veg Pakora',200],['Plain Maggi',80],['Veg Masala Maggi',100],['Cheese Maggi',120],['Chicken Pakora',320],['Chilly Paneer',320],['Chilly Chicken',340],['Veg Nuggets',250]] },
  { category: 'Local flavours', groups: [{ title: 'Momo', items: [['Steamed Veg',200],['Steamed Chicken',250],['Fried Veg',230],['Fried Chicken',280]] }, { title: 'Himachali', items: [['Siddu',200]], note: 'One portion includes 1 piece of traditional Himachali Siddu.' }], note: 'One portion of Momos includes 10 pieces. Momos and Siddu are freshly prepared. Preparation may take some time; please order in advance. Availability may vary depending on fresh stock and preparation.' },
  { category: 'Breakfast', groups: [{ title: 'Breakfast timing', items: [['8:00 AM – 11:00 AM','']] }, { title: 'Parantha', items: [['Plain Parantha',60],['Aloo Parantha',80],['Paneer Parantha',120],['Mix Parantha',120]] }, { title: 'Egg item', items: [['Boiled Egg (3)',120],['Egg Bhurji (3)',150],['Fried Egg (2)',80],['Cheese Omelette',120],['Masala Omelette',100]] }, { title: 'Toast / sandwich', items: [['Butter Toast',90],['Nutella Toast',120],['Veg Sandwich',150],['Veg Cheese Sandwich',200],['Grilled Sandwich',250]], note: 'Grilled Sandwich is served with Fries & Salad.' }, { title: 'Wholesome meals', items: [['Poori Bhaji',180],['Poha',180],['Corn Flakes',150]] }, { title: 'Add-ons', items: [['Curd',30],['Butter',20]] }] },
  { category: 'Main course', groups: [{ title: 'Veg', items: [['Dal Fry',210],['Dal Tadka',230],['Himachali Rajmah',280],['Kadhi (Curd)',220],['Mix Veg',210],['Aloo Gobhi',240],['Paneer Bhurji',340],['Kadahi Paneer',340],['Paneer Butter Masala',370],['Shahi Paneer',350],['Mutter Paneer',290],['Aloo Mutter',250],['Dal Makhni',260]] }, { title: 'Non-veg', items: [['Mutton Curry',490],['Rahra Chicken',290],['Chicken Masala',340],['Kadahi Chicken',360],['Butter Chicken',390],['Egg Curry (4 eggs)',250],['Chicken Curry',340]] }] },
  { category: 'Salad & raita', items: [['Green Salad',120],['Onion Salad',60],['Mix Raita',120],['Boondi Raita',150]] },
  { category: 'Accompanies', items: [['Plain Rice',150],['Jeera Rice',180],['Veg Pulaw',250],['Plain Roti',20],['Butter Roti',30]] },
  { category: 'Sweet menu', items: [['Gulab Jamun',120,'2 pieces of classic Gulab Jamun for a sweet finish.'],['Ice Cream',150,'Flavours are thoughtfully curated and may vary subject to availability.']] }
];
