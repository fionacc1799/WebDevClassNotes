// The original 33 midterm pieces, organized as an array of objects (Week 12).
const wardrobeItems = [
  {
    "id": "item-top_tshirt_jamesperse_white",
    "category": "tops",
    "src": "img/top_tshirt_jamesperse_white.webp",
    "name": "White V-neck T-shirt",
    "subcategory": "T-SHIRTS",
    "brand": "James Perse",
    "color": "White"
  },
  {
    "id": "item-top_tshirt_jamesperse_navy",
    "category": "tops",
    "src": "img/top_tshirt_jamesperse_navy.webp",
    "name": "Navy V-neck T-shirt",
    "subcategory": "T-SHIRTS",
    "brand": "James Perse",
    "color": "Navy"
  },
  {
    "id": "item-top_tshirt_pw_green",
    "category": "tops",
    "src": "img/top_tshirt_pw_green.webp",
    "name": "Green graphic T-shirt",
    "subcategory": "T-SHIRTS",
    "brand": "PW",
    "color": "Green"
  },
  {
    "id": "item-top_tshirt_skims_black",
    "category": "tops",
    "src": "img/top_tshirt_skims_black.webp",
    "name": "Black fitted T-shirt",
    "subcategory": "T-SHIRTS",
    "brand": "SKIMS",
    "color": "Black"
  },
  {
    "id": "item-top_knitwear_babyblue",
    "category": "tops",
    "src": "img/top_knitwear_babyblue.webp",
    "name": "Cropped wrap cardigan",
    "subcategory": "KNITWEAR",
    "brand": "Unspecified",
    "color": "Baby blue"
  },
  {
    "id": "item-top_knitwear_bm_black",
    "category": "tops",
    "src": "img/top_knitwear_bm_black.webp",
    "name": "Black V-neck knit",
    "subcategory": "KNITWEAR",
    "brand": "BM",
    "color": "Black"
  },
  {
    "id": "item-top_knitwear_yellow",
    "category": "tops",
    "src": "img/top_knitwear_yellow.webp",
    "name": "Yellow cardigan",
    "subcategory": "KNITWEAR",
    "brand": "Unspecified",
    "color": "Yellow"
  },
  {
    "id": "item-top_tank_black",
    "category": "tops",
    "src": "img/top_tank_black.webp",
    "name": "Black camisole",
    "subcategory": "TANKS & HALTER TOPS",
    "brand": "Unspecified",
    "color": "Black"
  },
  {
    "id": "item-top_tank_navy",
    "category": "tops",
    "src": "img/top_tank_navy.webp",
    "name": "Navy tube top",
    "subcategory": "TANKS & HALTER TOPS",
    "brand": "Unspecified",
    "color": "Navy"
  },
  {
    "id": "item-top_tank_skims",
    "category": "tops",
    "src": "img/top_tank_skims.webp",
    "name": "Pink lace camisole",
    "subcategory": "TANKS & HALTER TOPS",
    "brand": "SKIMS",
    "color": "Pink"
  },
  {
    "id": "item-top_halter_pw",
    "category": "tops",
    "src": "img/top_halter_pw.webp",
    "name": "Black halter top",
    "subcategory": "TANKS & HALTER TOPS",
    "brand": "PW",
    "color": "Black"
  },
  {
    "id": "item-bottom_jeans_black",
    "category": "bottoms",
    "src": "img/bottom_jeans_black.webp",
    "name": "Black wide-leg jeans",
    "subcategory": "JEANS",
    "brand": "Unspecified",
    "color": "Black"
  },
  {
    "id": "item-bottom_jeans_celine",
    "category": "bottoms",
    "src": "img/bottom_jeans_celine.webp",
    "name": "Blue flared jeans",
    "subcategory": "JEANS",
    "brand": "Celine",
    "color": "Blue"
  },
  {
    "id": "item-bottom_jeans_dior",
    "category": "bottoms",
    "src": "img/bottom_jeans_dior.webp",
    "name": "Blue wide-leg jeans",
    "subcategory": "JEANS",
    "brand": "Dior",
    "color": "Blue"
  },
  {
    "id": "item-bottom_jeans_white",
    "category": "bottoms",
    "src": "img/bottom_jeans_white.webp",
    "name": "White wide-leg jeans",
    "subcategory": "JEANS",
    "brand": "Unspecified",
    "color": "White"
  },
  {
    "id": "item-bottom_pants_vuori",
    "category": "bottoms",
    "src": "img/bottom_pants_vuori.webp",
    "name": "Pink cropped pants",
    "subcategory": "PANTS",
    "brand": "Vuori",
    "color": "Pink"
  },
  {
    "id": "item-bottom_shorts_bm_grey",
    "category": "bottoms",
    "src": "img/bottom_shorts_bm_grey.webp",
    "name": "Grey drawstring shorts",
    "subcategory": "SHORTS",
    "brand": "BM",
    "color": "Light grey"
  },
  {
    "id": "item-bottom_shorts_bm_white",
    "category": "bottoms",
    "src": "img/bottom_shorts_bm_white.webp",
    "name": "White shorts",
    "subcategory": "SHORTS",
    "brand": "BM",
    "color": "White"
  },
  {
    "id": "item-bottom_shorts_ganni",
    "category": "bottoms",
    "src": "img/bottom_shorts_ganni.webp",
    "name": "Red denim shorts",
    "subcategory": "SHORTS",
    "brand": "Ganni",
    "color": "Red"
  },
  {
    "id": "item-bottom_skirt_pw",
    "category": "bottoms",
    "src": "img/bottom_skirt_pw.webp",
    "name": "Dark midi skirt",
    "subcategory": "SKIRTS",
    "brand": "PW",
    "color": "Charcoal"
  },
  {
    "id": "item-outerwear_coat_trench",
    "category": "outerwear",
    "src": "img/outerwear_coat_trench.webp",
    "subcategory": "",
    "brand": "Unspecified",
    "color": "Beige",
    "name": "Short trench coat"
  },
  {
    "id": "item-outerwear_jacket_fur",
    "category": "outerwear",
    "src": "img/outerwear_jacket_fur.webp",
    "subcategory": "",
    "brand": "Unspecified",
    "color": "Cream",
    "name": "Fur-trim jacket"
  },
  {
    "id": "item-outerwear_jacket_vuori",
    "category": "outerwear",
    "src": "img/outerwear_jacket_vuori.webp",
    "subcategory": "",
    "brand": "Vuori",
    "color": "Pink",
    "name": "Pink zip jacket"
  },
  {
    "id": "item-dress_midi_black",
    "category": "dresses",
    "src": "img/dress_midi_black.webp",
    "subcategory": "",
    "brand": "Unspecified",
    "color": "Black",
    "name": "Black slip dress"
  },
  {
    "id": "item-dress_long_reformation",
    "category": "dresses",
    "src": "img/dress_long_reformation.webp",
    "subcategory": "",
    "brand": "Reformation",
    "color": "Peach floral",
    "name": "Floral long dress"
  },
  {
    "id": "item-dress_long_reformation_white",
    "category": "dresses",
    "src": "img/dress_long_reformation_white.webp",
    "subcategory": "",
    "brand": "Reformation",
    "color": "White floral",
    "name": "White floral dress"
  },
  {
    "id": "item-dress_short_isabelmarant",
    "category": "dresses",
    "src": "img/dress_short_isabelmarant.webp",
    "subcategory": "",
    "brand": "Isabel Marant",
    "color": "Ivory",
    "name": "Embroidered short dress"
  },
  {
    "id": "item-shoes_ballet_tonybianco",
    "category": "shoes",
    "src": "img/shoes_ballet_tonybianco.webp",
    "subcategory": "",
    "brand": "Tony Bianco",
    "color": "Black",
    "name": "Black ballet heels"
  },
  {
    "id": "item-shoes_sneakers_chanel",
    "category": "shoes",
    "src": "img/shoes_sneakers_chanel.webp",
    "subcategory": "",
    "brand": "Chanel",
    "color": "Beige",
    "name": "Beige sneakers"
  },
  {
    "id": "item-shoes_sneakers_pw",
    "category": "shoes",
    "src": "img/shoes_sneakers_pw.webp",
    "subcategory": "",
    "brand": "PW",
    "color": "Red",
    "name": "Red sneakers"
  },
  {
    "id": "item-bag_chanel",
    "category": "bags",
    "src": "img/bag_chanel.webp",
    "subcategory": "",
    "brand": "Chanel",
    "color": "Black",
    "name": "Quilted chain bag"
  },
  {
    "id": "item-bag_lv",
    "category": "bags",
    "src": "img/bag_lv.webp",
    "subcategory": "",
    "brand": "Louis Vuitton",
    "color": "White / Multicolor",
    "name": "Monogram bucket bag"
  },
  {
    "id": "item-accessories_hat_ysl",
    "category": "accessories",
    "src": "img/accessories_hat_ysl.webp",
    "subcategory": "",
    "brand": "YSL",
    "color": "Cream",
    "name": "Logo baseball cap"
  }
];
