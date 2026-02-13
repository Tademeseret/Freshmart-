// Sample Product Data
const productsDefault = [
    // Fruits
    { id: 1, name: "Fresh Bananas", category: "fruits", price: 25.00, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=200&fit=crop", stock: 50, featured: true },
    { id: 2, name: "Red Apples", category: "fruits", price: 45.00, image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300&h=200&fit=crop", stock: 30, featured: true },
    { id: 3, name: "Fresh Oranges", category: "fruits", price: 35.00, image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=300&h=200&fit=crop", stock: 40, featured: false },
    { id: 4, name: "Avocados", category: "fruits", price: 80.00, image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=300&h=200&fit=crop", stock: 25, featured: true },
    
    // Vegetables
    { id: 5, name: "Fresh Tomatoes", category: "vegetables", price: 30.00, image: "https://images.unsplash.com/photo-1546470427-e5e5d5d5b4b0?w=300&h=200&fit=crop", stock: 60, featured: true },
    { id: 6, name: "Green Lettuce", category: "vegetables", price: 20.00, image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=300&h=200&fit=crop", stock: 35, featured: false },
    { id: 7, name: "Carrots", category: "vegetables", price: 25.00, image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300&h=200&fit=crop", stock: 45, featured: true },
    { id: 8, name: "Bell Peppers", category: "vegetables", price: 55.00, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300&h=200&fit=crop", stock: 30, featured: false },
    
    // Dairy
    { id: 9, name: "Fresh Milk", category: "dairy", price: 65.00, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=200&fit=crop", stock: 20, featured: true },
    { id: 10, name: "Greek Yogurt", category: "dairy", price: 85.00, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=200&fit=crop", stock: 15, featured: false },
    { id: 11, name: "Cheese", category: "dairy", price: 120.00, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=300&h=200&fit=crop", stock: 25, featured: true },
    
    // Snacks
    { id: 12, name: "Mixed Nuts", category: "snacks", price: 150.00, image: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300&h=200&fit=crop", stock: 40, featured: false },
    { id: 13, name: "Potato Chips", category: "snacks", price: 45.00, image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=200&fit=crop", stock: 50, featured: true },
    { id: 14, name: "Chocolate Bar", category: "snacks", price: 35.00, image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=300&h=200&fit=crop", stock: 60, featured: false },
    
    // Beverages
    { id: 15, name: "Orange Juice", category: "beverages", price: 75.00, image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=300&h=200&fit=crop", stock: 30, featured: true },
    { id: 16, name: "Mineral Water", category: "beverages", price: 15.00, image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=200&fit=crop", stock: 100, featured: false },
    { id: 17, name: "Coffee Beans", category: "beverages", price: 200.00, image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=200&fit=crop", stock: 20, featured: true },
    
    // Household
    { id: 18, name: "Dish Soap", category: "household", price: 45.00, image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=200&fit=crop", stock: 35, featured: false },
    { id: 19, name: "Toilet Paper", category: "household", price: 85.00, image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=200&fit=crop", stock: 25, featured: true },
    { id: 20, name: "Laundry Detergent", category: "household", price: 120.00, image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=200&fit=crop", stock: 30, featured: false }
];

let products = [];
try {
    const stored = localStorage.getItem('products');
    const parsed = stored ? JSON.parse(stored) : null;
    if (Array.isArray(parsed)) {
        const byId = new Map();
        productsDefault.forEach(p => byId.set(p.id, p));
        parsed.forEach(p => {
            if (p && typeof p.id === 'number' && byId.has(p.id)) {
                byId.set(p.id, { ...byId.get(p.id), ...p });
            } else if (p && typeof p.id === 'number') {
                byId.set(p.id, p);
            }
        });
        products = Array.from(byId.values());
        try { localStorage.setItem('products', JSON.stringify(products)); } catch (_) {}
    } else {
        products = productsDefault;
        try { localStorage.setItem('products', JSON.stringify(productsDefault)); } catch (_) {}
    }
} catch (_) {
    products = productsDefault;
}

// Global Variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let currentFilter = 'all';
let searchQuery = '';
let deleteProductId = null;
let currentLang = localStorage.getItem('lang') || 'en';

const translations = {
    en: {
        brand: 'FreshMart',
        brand_admin: 'FreshMart Admin',
        nav_home: 'Home',
        nav_products: 'Products',
        nav_about: 'About',
        nav_contact: 'Contact',
        nav_login: 'Login',
        nav_logout: 'Logout',
        nav_admin: 'Admin',
        nav_dashboard: 'Dashboard',
        nav_view_site: 'View Site',
        hero_title: 'Fresh Groceries Delivered to Your Door',
        hero_subtitle: "Shop from the comfort of your home with FreshMart's premium quality products",
        shop_now: 'Shop Now',
        featured_products: 'Featured Products',
        our_products: 'Our Products',
        shop_by_category: 'Shop by Category',
        cat_fruits: 'Fruits',
        cat_vegetables: 'Vegetables',
        cat_dairy: 'Dairy',
        cat_snacks: 'Snacks',
        cat_beverages: 'Beverages',
        cat_household: 'Household',
        footer_quick_links: 'Quick Links',
        footer_contact_info: 'Contact Info',
        footer_tagline: 'Your trusted online supermarket for fresh, quality groceries delivered to your doorstep.',
        footer_rights: 'All rights reserved.',
        admin_dashboard_title: 'Admin Dashboard',
        stat_total_products: 'Total Products',
        stat_orders_today: 'Orders Today',
        stat_total_customers: 'Total Customers',
        stat_revenue_today: 'Revenue Today',
        qa_add_product: 'Add Product',
        qa_add_product_desc: 'Add new products to inventory',
        qa_view_orders: 'View Orders',
        qa_view_orders_desc: 'Manage customer orders',
        qa_customers: 'Customers',
        qa_customers_desc: 'View customer information',
        qa_reports: 'Reports',
        qa_reports_desc: 'Sales and analytics',
        panel_product_mgmt: 'Product Management',
        btn_add_product: 'Add Product',
        th_image: 'Image',
        th_name: 'Name',
        th_category: 'Category',
        th_price: 'Price',
        th_stock: 'Stock',
        th_unit: 'Unit',
        th_actions: 'Actions',
        panel_site_settings: 'Site Settings',
        label_home_image: 'Home Page Image',
        btn_save_image: 'Save Image',
        modal_add_product: 'Add New Product',
        label_product_name_en: 'Product Name (English):',
        label_product_name_am: 'Product Name (Amharic):',
        label_product_name_om: 'Product Name (Oromo):',
        label_product_name_ti: 'Product Name (Tigrinya):',
        label_product_name_so: 'Product Name (Somali):',
        label_category: 'Category:',
        opt_select_category: 'Select Category',
        label_price: 'Price (ETB):',
        label_stock_qty: 'Stock Quantity:',
        label_unit: 'Unit:',
        label_image_url: 'Image URL:',
        label_image_file: 'Image File:',
        unit_none: 'None',
        unit_litre: 'Litre',
        unit_kilo: 'Kilo',
        unit_single: 'Single',
        unit_packet: 'Packet',
        label_description_en: 'Description (English):',
        label_description_am: 'Description (Amharic):',
        label_description_om: 'Description (Oromo):',
        label_description_ti: 'Description (Tigrinya):',
        label_description_so: 'Description (Somali):',
        btn_save_product: 'Save Product',
        modal_confirm_delete: 'Confirm Delete',
        modal_delete_text: 'Are you sure you want to delete this product? This action cannot be undone.',
        btn_cancel: 'Cancel',
        btn_delete: 'Delete',
        login_welcome: 'Welcome Back!',
        login_subtitle: 'Sign in to your FreshMart account',
        label_email: 'Email Address',
        label_password: 'Password',
        remember_me: 'Remember me',
        forgot_password: 'Forgot Password?',
        btn_sign_in: 'Sign In',
        or: 'or',
        continue_google: 'Continue with Google',
        continue_facebook: 'Continue with Facebook',
        tab_login: 'Login',
        tab_signup: 'Sign Up',
        signup_create: 'Create Account',
        signup_subtitle: 'Join FreshMart for fresh groceries delivered to your door',
        label_first_name: 'First Name',
        label_last_name: 'Last Name',
        label_phone: 'Phone Number',
        label_confirm_password: 'Confirm Password',
        agree_terms_prefix: 'I agree to the ',
        terms_of_service: 'Terms of Service',
        privacy_policy: 'Privacy Policy',
        and: 'and',
        btn_create_account: 'Create Account',
        contact_us: 'Contact Us',
        get_in_touch: 'Get in Touch',
        contact_intro: "We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
        address: 'Address',
        phone: 'Phone',
        email: 'Email',
        business_hours: 'Business Hours',
        label_full_name: 'Full Name *',
        label_subject: 'Subject *',
        opt_select_subject: 'Select a subject',
        subject_general: 'General Inquiry',
        subject_order: 'Order Support',
        subject_delivery: 'Delivery Issue',
        subject_product: 'Product Question',
        subject_complaint: 'Complaint',
        subject_suggestion: 'Suggestion',
        label_message: 'Message *',
        btn_send_message: 'Send Message',
        modal_message_sent: 'Message Sent Successfully!',
        modal_message_sent_desc: "Thank you for contacting us. We'll get back to you within 24 hours.",
        shopping_cart: 'Shopping Cart',
        order_summary: 'Order Summary',
        subtotal: 'Subtotal:',
        delivery_fee: 'Delivery Fee:',
        total: 'Total:',
        proceed_checkout: 'Proceed to Checkout',
        checkout: 'Checkout',
        label_address: 'Delivery Address:',
        label_payment_method: 'Payment Method:',
        opt_select_payment: 'Select Payment Method',
        cash_on_delivery: 'Cash on Delivery',
        label_payment_phone: 'Payment Phone Number:',
        place_order: 'Place Order',
        about_title: 'About FreshMart',
        about_welcome: 'Welcome to FreshMart',
        our_mission: 'Our Mission',
        our_values: 'Our Values',
        value_freshness: 'Freshness',
        value_quality: 'Quality',
        value_trust: 'Trust',
        value_community: 'Community',
        add_to_cart: 'Add to Cart',
        remove: 'Remove',
        filter_all: 'All Products',
        search_products: 'Search products...',
        hero_image_saved: 'Home image saved',
        ph_product_name: 'Letters/spaces only, no numbers, max 50',
        ph_price: 'Number only',
        ph_stock: 'Integer, \u2265 0',
        ph_customer_name: 'Letters only, max 50',
        ph_customer_phone: '+ and digits only, max 20',
        ph_customer_address: 'Letters, numbers, commas, spaces, max 100',
        ph_payment_phone: 'Must start with +, digits only, max 20',
        ph_contact_name: 'Letters only, max 30',
        ph_contact_email: 'Valid email, max 50',
        ph_contact_phone: '+ and digits only, max 20',
        your_cart_empty: 'Your cart is empty',
        add_some_products: 'Add some products to get started!'
    },
    am: {
        brand: 'ፍሬሽማርት',
        brand_admin: 'ፍሬሽማርት አድሚን',
        nav_home: 'መነሻ',
        nav_products: 'ምርቶች',
        nav_about: 'ስለ እኛ',
        nav_contact: 'ያግኙን',
        nav_login: 'መግባት',
        nav_logout: 'መውጣት',
        nav_admin: 'አድሚን',
        nav_dashboard: 'ዳሽቦርድ',
        nav_view_site: 'ሳይት እይ',
        hero_title: 'አዳዲስ ምግቦች ወደ ቤትዎ ይደርሳሉ',
        hero_subtitle: 'ከቤትዎ በምቹ ጊዜ ፍሬሽማርት ጥራት ያለው ምርት ይግዙ',
        shop_now: 'አሁን ይግዙ',
        featured_products: 'የተለዩ ምርቶች',
        our_products: 'ምርቶቻችን',
        shop_by_category: 'በምድብ ይግዙ',
        cat_fruits: 'ፍራፍሬ',
        cat_vegetables: 'አትክልት',
        cat_dairy: 'የወተት ምርቶች',
        cat_snacks: 'ነጭ ምግብ',
        cat_beverages: 'መጠጥ',
        cat_household: 'ቤት ውስጥ',
        footer_quick_links: 'በፍጥነት ማገናኘት',
        footer_contact_info: 'የመገናኘት መረጃ',
        footer_tagline: 'በጥራት ያለ እቃ ወደ ቤትዎ እንደምንደርስ እናሳስባለን',
        footer_rights: 'ሁሉም መብቶች ተከበሩ',
        admin_dashboard_title: 'የአድሚን ዳሽቦርድ',
        stat_total_products: 'አጠቃላይ ምርቶች',
        stat_orders_today: 'ዛሬ ትዕዛዛት',
        stat_total_customers: 'አጠቃላይ ደንበኞች',
        stat_revenue_today: 'ዛሬ ገቢ',
        qa_add_product: 'ምርት አክል',
        qa_add_product_desc: 'አዲስ ምርቶች አክል',
        qa_view_orders: 'ትዕዛዛት እይ',
        qa_view_orders_desc: 'የደንበኞች ትዕዛዛት አስተዳድር',
        qa_customers: 'ደንበኞች',
        qa_customers_desc: 'የደንበኞች መረጃ እይ',
        qa_reports: 'ሪፖርቶች',
        qa_reports_desc: 'ሽያጭ እና ትንተና',
        panel_product_mgmt: 'የምርት አስተዳደር',
        btn_add_product: 'ምርት አክል',
        th_image: 'ምስል',
        th_name: 'ስም',
        th_category: 'ምድብ',
        th_price: 'ዋጋ',
        th_stock: 'ክምችት',
        th_unit: 'መለኪያ',
        th_actions: 'እርምጃዎች',
        panel_site_settings: 'የሳይት ቅንብሮች',
        label_home_image: 'የመነሻ ገፅ ምስል',
        btn_save_image: 'ምስል አስቀምጥ',
        modal_add_product: 'አዲስ ምርት አክል',
        label_product_name_en: 'የምርት ስም (እንግሊዝኛ):',
        label_product_name_am: 'የምርት ስም (አማርኛ):',
        label_product_name_om: 'የምርት ስም (ኦሮሞ):',
        label_product_name_ti: 'የምርት ስም (ትግርኛ):',
        label_product_name_so: 'የምርት ስም (ሶማሊ):',
        label_category: 'ምድብ:',
        opt_select_category: 'ምድብ ምረጥ',
        label_price: 'ዋጋ (ETB):',
        label_stock_qty: 'የክምችት መጠን:',
        label_unit: 'መለኪያ:',
        label_image_url: 'የምስል URL:',
        label_image_file: 'የምስል ፋይል:',
        unit_none: 'ምንም',
        unit_litre: 'ሊትር',
        unit_kilo: 'ኪሎ',
        unit_single: 'ነጠላ',
        unit_packet: 'ፓኬት',
        label_description_en: 'መግለጫ (እንግሊዝኛ):',
        label_description_am: 'መግለጫ (አማርኛ):',
        label_description_om: 'መግለጫ (ኦሮሞ):',
        label_description_ti: 'መግለጫ (ትግርኛ):',
        label_description_so: 'መግለጫ (ሶማሊ):',
        btn_save_product: 'ምርት አስቀምጥ',
        modal_confirm_delete: 'ማጥፋትን አረጋግጥ',
        modal_delete_text: 'ይህን ምርት ለማጥፋት ይፈልጋሉ? እርምጃው አይመለስም።',
        btn_cancel: 'ሰር',
        btn_delete: 'አጥፍ',
        login_welcome: 'እንኳን በደህና መጣችሁ',
        login_subtitle: 'ወደ ፍሬሽማርት መለያዎ ይግቡ',
        label_email: 'ኢሜል አድራሻ',
        label_password: 'የይለፍ ቃል',
        remember_me: 'አስታወስ',
        forgot_password: 'የይለፍ ቃል ረሳይ?',
        btn_sign_in: 'ግባ',
        or: 'ወይም',
        continue_google: 'በGoogle ቀጥል',
        continue_facebook: 'በFacebook ቀጥል',
        tab_login: 'መግባት',
        tab_signup: 'መመዝገብ',
        signup_create: 'መለያ ፍጠር',
        signup_subtitle: 'የቤት ደጅ እቃ ለመላክ ይቀላቀሉ',
        label_first_name: 'ስም',
        label_last_name: 'የአባት ስም',
        label_phone: 'ስልክ ቁጥር',
        label_confirm_password: 'የይለፍ ቃል አረጋግጥ',
        agree_terms_prefix: 'እባክዎን ',
        terms_of_service: 'የአገልግሎት ውሎ',
        privacy_policy: 'የግላዊነት ፖሊሲ',
        and: 'እና',
        btn_create_account: 'መለያ ፍጠር',
        contact_us: 'ያግኙን',
        get_in_touch: 'እኛን ያነጋግሩ',
        contact_intro: 'መልዕክት ይላኩልን፣ በፍጥነት እንመልሳለን።',
        address: 'አድራሻ',
        phone: 'ስልክ',
        email: 'ኢሜል',
        business_hours: 'የስራ ሰዓት',
        label_full_name: 'ሙሉ ስም *',
        label_subject: 'ርዕስ *',
        opt_select_subject: 'ርዕስ ምረጥ',
        subject_general: 'አጠቃላይ ጥያቄ',
        subject_order: 'ድጋፍ ትዕዛዝ',
        subject_delivery: 'የመላኪያ ችግኝ',
        subject_product: 'የምርት ጥያቄ',
        subject_complaint: 'ቅሬታ',
        subject_suggestion: 'ሀሳብ',
        label_message: 'መልዕክት *',
        btn_send_message: 'መልእክት ላክ',
        modal_message_sent: 'መልእክት ተልኳል',
        modal_message_sent_desc: 'እናመሰግናለን፣ በ24 ሰዓት ውስጥ እንመልስ።',
        shopping_cart: 'የግዢ ጋሪ',
        order_summary: 'የትዕዛዝ መጠቀሚያ',
        subtotal: 'ንዑስ ድምር:',
        delivery_fee: 'የመላኪያ ክፍያ:',
        total: 'ጠቅላላ:',
        proceed_checkout: 'ወደ ክፍያ ቀጥል',
        checkout: 'ክፍያ',
        label_address: 'የመላኪያ አድራሻ:',
        label_payment_method: 'የክፍያ መንገድ:',
        opt_select_payment: 'መንገድ ምረጥ',
        cash_on_delivery: 'በማድረስ ጊዜ ክፍያ',
        label_payment_phone: 'የክፍያ ስልክ ቁጥር:',
        place_order: 'ትዕዛዝ አድርግ',
        about_title: 'ስለ ፍሬሽማርት',
        about_welcome: 'እንኳን ወደ ፍሬሽማርት በደህና መጣችሁ',
        our_mission: 'ሚስናችን',
        our_values: 'እሴቶቻችን',
        value_freshness: ' تازነት',
        value_quality: 'ጥራት',
        value_trust: 'እምነት',
        value_community: 'ማህበረሰብ',
        add_to_cart: 'ወደ ጋሪ አክል',
        remove: 'አስወግድ',
        filter_all: 'ሁሉም ምርቶች',
        search_products: 'ምርቶችን ፈልግ...',
        hero_image_saved: 'የመነሻ ምስል ተቀምጧል',
        ph_product_name: 'ቁምፊ/ክፍተት ብቻ፣ ቁጥር አይኖር፣ ከፍተኛ 50',
        ph_price: 'ቁጥር ብቻ',
        ph_stock: 'ኢንተጀር ፣ \u2265 0',
        ph_customer_name: 'ቁምፊ ብቻ፣ ከፍተኛ 50',
        ph_customer_phone: '+ እና ቁጥሮች ብቻ፣ ከፍተኛ 20',
        ph_customer_address: 'ቁምፊ፣ ቁጥሮች፣ ኮማ፣ ክፍተት ብቻ፣ ከፍተኛ 100',
        ph_payment_phone: '+ ጀምር፣ ቁጥሮች ብቻ፣ ከፍተኛ 20',
        ph_contact_name: 'ቁምፊ ብቻ፣ ከፍተኛ 30',
        ph_contact_email: 'ትክክለኛ ኢሜል፣ ከፍተኛ 50',
        ph_contact_phone: '+ እና ቁጥሮች ብቻ፣ ከፍተኛ 20',
        your_cart_empty: 'ጋሪዎ ባዶ ነው',
        add_some_products: 'ምርቶች ያክሉ ለመጀመር'
    },
    om: {
        brand: 'FreshMart',
        nav_home: 'Fuula Jalqabaa',
        nav_products: 'Miidhaa',
        nav_about: 'Waa’ee Keenyaa',
        nav_contact: 'Nu qunnamaa',
        nav_login: 'Seeni',
        nav_logout: 'Ba’i',
        nav_admin: 'Bulchaa',
        hero_title: 'Miidhaa haaraa gara mana keetti ni geessina',
        hero_subtitle: 'FreshMart irraa qulqullina ol’aanaa mana kee keessa taa’uun bitadhu',
        shop_now: 'Amma bitaa',
        featured_products: 'Miidhaa filataman',
        our_products: 'Miidhaa keenya',
        shop_by_category: 'Gosaatiin bitaa',
        cat_fruits: 'Muduraa',
        cat_vegetables: 'Misirroowwan',
        cat_dairy: 'Aannan',
        cat_snacks: 'Qabiyyee xiqqaa',
        cat_beverages: 'Dhaabbilee dhuguu',
        cat_household: 'Mana keessaa',
        footer_quick_links: 'Lakkiwwan saffisaa',
        footer_contact_info: 'Odeeffannoo qunnamtii',
        footer_tagline: 'Miidhaa qulqulluu gara mana keetti geessina',
        footer_rights: 'Mirgi hundi ni eegame',
        add_to_cart: 'Gara gaarii dabali',
        remove: 'Haquuqu',
        filter_all: 'Miidhaa hunda',
        search_products: 'Miidhaa barbaadi...',
        your_cart_empty: 'Gaarii kee duwwaa dha',
        add_some_products: 'Miidhaa muraasa dabaluu jalqabi'
        ,
        ph_product_name: 'Barreeffama/fageenya qofaa, lakkoofsa hin jiraatu, hanga 50',
        ph_price: 'Lakkoofsa qofaa',
        ph_stock: 'Lakkoofsa guutuu, \u2265 0',
        ph_customer_name: 'Maqaa qubee qofaa, hanga 50',
        ph_customer_phone: '+ fi lakkoofsa qofaa, hanga 20',
        ph_customer_address: 'Qubee, lakkoofsa, comma, fageenya, hanga 100',
        ph_payment_phone: 'Kaʼi +, lakkoofsa qofaa, hanga 20',
        ph_contact_name: 'Qubee qofaa, hanga 30',
        ph_contact_email: 'Imeelii sirrii, hanga 50',
        ph_contact_phone: '+ fi lakkoofsa qofaa, hanga 20',
        label_product_name_en: 'Maqaa Produktii (Ingiliffaa):',
        label_product_name_am: 'Maqaa Produktii (Afaan Amaaraa):',
        label_product_name_om: 'Maqaa Produktii (Afaan Oromoo):',
        label_product_name_ti: 'Maqaa Produktii (Tigiraay):',
        label_product_name_so: 'Maqaa Produktii (Somalii):',
        label_description_en: 'Ibsa (Ingiliffaa):',
        label_description_am: 'Ibsa (Afaan Amaaraa):',
        label_description_om: 'Ibsa (Afaan Oromoo):',
        label_description_ti: 'Ibsa (Tigiraay):',
        label_description_so: 'Ibsa (Somalii):'
    },
    ti: {
        brand: 'ፍሬሽማርት',
        nav_home: 'መነሻ',
        nav_products: 'ምርታት',
        nav_about: 'ብዛዕባና',
        nav_contact: 'ኣውት ምግባር',
        nav_login: 'ናይ መዝገብ',
        nav_logout: 'ወጽእ',
        nav_admin: 'ኣድሚን',
        hero_title: 'ናይ ፍራፍሬ ምግብ ናብ ናይ ሓውትኻ ይጀምር',
        hero_subtitle: 'ብFreshMart ጥራይ ምርት ካብ ናይ መነባብር ቤት ተግበር',
        shop_now: 'ሕጂ ዝቐርብ',
        featured_products: 'ዝተመረጹ ምርታት',
        our_products: 'ምርታትና',
        shop_by_category: 'ብምንጭ ዝውሃብ',
        cat_fruits: 'ፍራፍሬ',
        cat_vegetables: 'ተቓሊሉ',
        cat_dairy: 'ወተት',
        cat_snacks: 'ስናክስ',
        cat_beverages: 'መጠጥ',
        cat_household: 'ገጠር ናይ መንበር',
        footer_quick_links: 'ንኸፊል ማሕበር',
        footer_contact_info: 'መረጃ ናይ ግንኙነት',
        footer_tagline: 'ጥራይ ምርት ናብ ቤትኻ ንምምጣል',
        footer_rights: 'መሰል መብታት ምስርሕ',
        your_cart_empty: 'ጋሪኻ ባዶ እዩ',
        add_some_products: 'ንጀምር ምርታት ኣኽል',
        add_to_cart: 'ናብ ጋሪ ወስኽ',
        remove: 'ሰርዝ',
        ph_product_name: 'ፊደላት/ንጥል ብቻ፣ ቍጽሪ ኣይኮነን፣ ኣብ 50',
        ph_price: 'ቍጽሪ ብቻ',
        ph_stock: 'ሙሉ ቁጥሪ, \u2265 0',
        ph_customer_name: 'ስም ፊደላት ብቻ, ኣብ 50',
        ph_customer_phone: '+ እና ቁጽሪ ብቻ, ኣብ 20',
        ph_customer_address: 'ፊደላት, ቁጽሪ, ኮማ, ንጥል ብቻ, ኣብ 100',
        ph_payment_phone: 'ጀምር ብ +, ቁጽሪ ብቻ, ኣብ 20',
        ph_contact_name: 'ፊደላት ብቻ, ኣብ 30',
        ph_contact_email: 'ኢመይል ትክክል, ኣብ 50',
        ph_contact_phone: '+ እና ቁጽሪ ብቻ, ኣብ 20',
        label_product_name_en: 'ስም ናይ ናይ ምርት (እንግሊዝኛ):',
        label_product_name_am: 'ስም ናይ ምርት (ኣማርኛ):',
        label_product_name_om: 'ስም ናይ ምርት (ኦሮሞ):',
        label_product_name_ti: 'ስም ናይ ምርት (ትግርኛ):',
        label_product_name_so: 'ስም ናይ ምርት (ሶማሊ):',
        label_description_en: 'መብርሂ (እንግሊዝኛ):',
        label_description_am: 'መብርሂ (ኣማርኛ):',
        label_description_om: 'መብርሂ (ኦሮሞ):',
        label_description_ti: 'መብርሂ (ትግርኛ):',
        label_description_so: 'መብርሂ (ሶማሊ):'
    },
    so: {
        brand: 'FreshMart',
        nav_home: 'Bogga Hore',
        nav_products: 'Alaabo',
        nav_about: 'Ku Saabsanaa',
        nav_contact: 'Nala soo xiriir',
        nav_login: 'Gali',
        nav_logout: 'Ka bax',
        nav_admin: 'Maamul',
        hero_title: 'Cuntooyin cusub gurigaaga ayaa lagu gaarsiinayaa',
        hero_subtitle: 'Ka dukaamee gurigaaga adigoo jooga, alaabo tayo sare leh',
        shop_now: 'Iibso Hadda',
        featured_products: 'Alaabooyin la xushay',
        our_products: 'Alaabtayada',
        shop_by_category: 'Ku iibso qaybaha',
        cat_fruits: 'Miro',
        cat_vegetables: 'Khudaarta',
        cat_dairy: 'Caano',
        cat_snacks: 'Cunto fudud',
        cat_beverages: 'Cabitaanno',
        cat_household: 'Guriga',
        footer_quick_links: 'Xiriir degdeg ah',
        footer_contact_info: 'Xogta xiriirka',
        footer_tagline: 'Alaabo tayo leh gurigaaga ayaa lagu gaarsiinayaa',
        footer_rights: 'Xuquuqda oo dhan way ilaalisan tahay',
        add_to_cart: 'Ku dar gaari',
        remove: 'Ka saar',
        filter_all: 'Alaabooyinka oo dhan',
        search_products: 'Raadi alaabo...',
        your_cart_empty: 'Gaarigaagu madhan yahay',
        add_some_products: 'Ku dar alaabo si aad u bilowdo'
        ,
        label_product_name_en: 'Magaca Alaabta (Ingiriis):',
        label_product_name_am: 'Magaca Alaabta (Axmaariga):',
        label_product_name_om: 'Magaca Alaabta (Oromo):',
        label_product_name_ti: 'Magaca Alaabta (Tigrinya):',
        label_product_name_so: 'Magaca Alaabta (Soomaali):',
        label_description_en: 'Sharaxaad (Ingiriis):',
        label_description_am: 'Sharaxaad (Axmaariga):',
        label_description_om: 'Sharaxaad (Oromo):',
        label_description_ti: 'Sharaxaad (Tigrinya):',
        label_description_so: 'Sharaxaad (Soomaali):'
    }
};

function t(key) {
    const langPack = translations[currentLang] || translations.en;
    return (langPack && langPack[key]) || translations.en[key] || key;
}

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (key) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (key) el.setAttribute('placeholder', t(key));
    });
}

function setupLanguageSelector() {
    const select = document.getElementById('lang-select');
    if (select) {
        select.value = currentLang;
        select.addEventListener('change', (e) => {
            currentLang = e.target.value;
            localStorage.setItem('lang', currentLang);
            document.documentElement.lang = currentLang;
            applyTranslations();
        });
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    try {
        initializeApp();
    } catch (e) {
        console.error(e);
        try { showNotification('Initialization error. Please refresh.', 'error'); } catch (_) {}
    }
});

function initializeApp() {
    // Load theme
    loadTheme();
    
    // Update cart count
    updateCartCount();
    
    // Update navigation based on user status
    updateNavigation();
    
    // Initialize page-specific functionality
    const currentPage = getCurrentPage();
    
    switch(currentPage) {
        case 'index':
            loadFeaturedProducts();
            setupCategoryNavigation();
            loadHeroImage();
            break;
        case 'products':
            loadAllProducts();
            setupProductFilters();
            setupSearch();
            break;
        case 'cart':
            loadCartItems();
            break;
        case 'contact':
            setupContactForm();
            break;
        case 'login':
            setupAuthForms();
            break;
        case 'admin':
            if (isAdmin()) {
                loadAdminDashboard();
            } else {
                window.location.href = 'login.html';
            }
            break;
    }
    
    // Setup mobile navigation
    setupMobileNav();
    
    // Setup modals
    setupModals();

    document.documentElement.lang = currentLang;
    setupLanguageSelector();
    applyTranslations();
}

function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop().split('.')[0];
    return page || 'index';
}

// Theme Management
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Add transition effect
    document.body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 300);
}

function updateThemeIcon(theme) {
    const themeToggle = document.querySelector('.theme-toggle i');
    if (themeToggle) {
        themeToggle.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Mobile Navigation
function setupMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Product Management
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featured-products');
    if (!featuredContainer) return;
    
    const featuredProducts = products.filter(product => product.featured).slice(0, 6);
    featuredContainer.innerHTML = featuredProducts.map(product => createProductCard(product)).join('');
}

function loadAllProducts() {
    const productsContainer = document.getElementById('products-grid');
    if (!productsContainer) return;
    
    let filteredProducts = products;
    
    // Apply category filter
    if (currentFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === currentFilter);
    }
    
    // Apply search filter
    if (searchQuery) {
        filteredProducts = filteredProducts.filter(product => 
            (getProductName(product) || '').toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    
    productsContainer.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    
    // Add animation delay for each product
    const productCards = productsContainer.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

function createProductCard(product) {
    return `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${getProductName(product)}</h3>
                <p class="product-price">ETB ${product.price.toFixed(2)}</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> ${t('add_to_cart')}
                </button>
            </div>
        </div>
    `;
}

// Product Filters
function setupProductFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Update filter and reload products
            currentFilter = button.dataset.category;
            loadAllProducts();
        });
    });
}

// Search Functionality
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        loadAllProducts();
    });
}

// Category Navigation
function setupCategoryNavigation() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            window.location.href = `products.html?category=${category}`;
        });
    });
    
    // Check for category parameter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
        currentFilter = categoryParam;
        // Update active filter button
        const filterBtn = document.querySelector(`[data-category="${categoryParam}"]`);
        if (filterBtn) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            filterBtn.classList.add('active');
        }
    }
}

// Cart Management
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    showNotification('Product added to cart!', 'success');
    
    // Add animation to cart icon
    const cartIcon = document.querySelector('.cart-link');
    if (cartIcon) {
        cartIcon.style.animation = 'bounce 0.6s ease';
        setTimeout(() => {
            cartIcon.style.animation = '';
        }, 600);
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    loadCartItems();
    showNotification('Product removed from cart!', 'warning');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    updateCartCount();
    loadCartItems();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Add pulse animation when count changes
        if (totalItems > 0) {
            cartCount.style.animation = 'pulse 0.3s ease';
            setTimeout(() => {
                cartCount.style.animation = '';
            }, 300);
        }
    }
}

function loadCartItems() {
    const cartContainer = document.getElementById('cart-items');
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h3>${t('your_cart_empty') || 'Your cart is empty'}</h3>
                <p>${t('add_some_products') || 'Add some products to get started!'}</p>
                <a href="products.html" class="cta-button">${t('shop_now')}</a>
            </div>
        `;
        updateCartSummary(0);
        return;
    }
    
    cartContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">ETB ${item.price.toFixed(2)}</p>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i> ${t('remove') || 'Remove'}
                </button>
            </div>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    updateCartSummary(subtotal);
}

function updateCartSummary(subtotal) {
    const subtotalElement = document.getElementById('subtotal');
    const deliveryFeeElement = document.getElementById('delivery-fee');
    const totalElement = document.getElementById('total');
    const checkoutTotalElement = document.getElementById('checkout-total');
    
    const deliveryFee = subtotal > 0 ? 50 : 0;
    const total = subtotal + deliveryFee;
    
    if (subtotalElement) subtotalElement.textContent = `ETB ${subtotal.toFixed(2)}`;
    if (deliveryFeeElement) deliveryFeeElement.textContent = `ETB ${deliveryFee.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `ETB ${total.toFixed(2)}`;
    if (checkoutTotalElement) checkoutTotalElement.textContent = `ETB ${total.toFixed(2)}`;
}

// Checkout Process
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.style.display = 'block';
        
        // Update total in checkout modal
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const total = subtotal + 50; // Delivery fee
        const checkoutTotal = document.getElementById('checkout-total');
        if (checkoutTotal) {
            checkoutTotal.textContent = `ETB ${total.toFixed(2)}`;
        }
    }
}

function setupCheckoutForm() {
    const checkoutForm = document.getElementById('checkout-form');
    const paymentMethodSelect = document.getElementById('payment-method');
    const paymentDetails = document.getElementById('payment-details');
    const nameInput = document.getElementById('customer-name');
    const phoneInput = document.getElementById('customer-phone');
    const addressInput = document.getElementById('customer-address');
    const nameErr = document.getElementById('customer-name-error');
    const phoneErr = document.getElementById('customer-phone-error');
    const addressErr = document.getElementById('customer-address-error');
    const payPhoneInput = document.getElementById('payment-phone');
    const payPhoneErr = document.getElementById('payment-phone-error');
    
    if (paymentMethodSelect && paymentDetails) {
        paymentMethodSelect.addEventListener('change', (e) => {
            const method = e.target.value;
            if (method === 'telebirr' || method === 'cbe-birr' || method === 'mpesa') {
                paymentDetails.style.display = 'block';
                document.getElementById('payment-phone').required = true;
            } else {
                paymentDetails.style.display = 'none';
                document.getElementById('payment-phone').required = false;
            }
        });
    }
    
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Client-side validations
            let ok = true;
            [nameInput, phoneInput, addressInput, payPhoneInput].forEach(el => { if (el) el.classList.remove('invalid'); });
            if (nameErr) nameErr.textContent = '';
            if (phoneErr) phoneErr.textContent = '';
            if (addressErr) addressErr.textContent = '';
            if (payPhoneErr) payPhoneErr.textContent = '';

            if (nameInput && !/^[A-Za-z\s]{1,50}$/.test(nameInput.value.trim())) {
                if (nameErr) nameErr.textContent = 'Name must be letters only, max 50';
                nameInput.classList.add('invalid');
                ok = false;
            }
            const addrVal = addressInput ? addressInput.value.trim() : '';
            if (addressInput && addrVal.length === 0) {
                if (addressErr) addressErr.textContent = 'Address is required';
                addressInput.classList.add('invalid');
                ok = false;
            } else if (addressInput && addrVal.length > 100) {
                if (addressErr) addressErr.textContent = 'Address must be at most 100 characters';
                addressInput.classList.add('invalid');
                ok = false;
            } else if (addressInput && !/^[A-Za-z0-9,\s]{1,100}$/.test(addrVal)) {
                if (addressErr) addressErr.textContent = 'Address allows letters, numbers, commas, spaces only';
                addressInput.classList.add('invalid');
                ok = false;
            }
            if (phoneInput && !/^\+?[0-9]{1,20}$/.test(phoneInput.value.trim())) {
                if (phoneErr) phoneErr.textContent = 'Phone must be + and digits only (max 20)';
                phoneInput.classList.add('invalid');
                ok = false;
            }
            const pm = paymentMethodSelect ? paymentMethodSelect.value : '';
            if ((pm === 'telebirr' || pm === 'cbe-birr' || pm === 'mpesa')) {
                const pphone = payPhoneInput ? payPhoneInput.value.trim() : '';
                if (!/^\+[0-9]{1,20}$/.test(pphone)) {
                    if (payPhoneErr) payPhoneErr.textContent = 'Payment phone must start with + and digits only (max 20)';
                    if (payPhoneInput) payPhoneInput.classList.add('invalid');
                    ok = false;
                }
            }
            if (ok) processOrder();
        });
    }
}

function processOrder() {
    // Simulate order processing
    showNotification('Processing your order...', 'info');
    
    setTimeout(() => {
        // Clear cart
        cart = [];
        saveCart();
        updateCartCount();
        
        // Close modal
        document.getElementById('checkout-modal').style.display = 'none';
        
        // Show success message
        showNotification('Order placed successfully! We will contact you soon.', 'success');
        
        // Redirect to home page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    }, 2000);
}

// Contact Form
function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateContactForm()) {
            // Simulate form submission
            showNotification('Sending message...', 'info');
            
            setTimeout(() => {
                contactForm.reset();
                showNotification('Message sent successfully!', 'success');
                
                // Show success modal
                const successModal = document.getElementById('success-modal');
                if (successModal) {
                    successModal.style.display = 'block';
                }
            }, 1500);
        }
    });
}

function validateContactForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();
    
    let isValid = true;
    
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(error => error.textContent = '');
    
    // Validate name (letters only, max 30)
    if (!name) {
        document.getElementById('name-error').textContent = 'Name is required';
        isValid = false;
    } else if (!/^[A-Za-z\s]{1,30}$/.test(name)) {
        document.getElementById('name-error').textContent = 'Name must be letters only, max 30';
        isValid = false;
    }
    
    // Validate email (valid format, max 50)
    if (!email) {
        document.getElementById('email-error').textContent = 'Email is required';
        isValid = false;
    } else if (email.length > 50) {
        document.getElementById('email-error').textContent = 'Email must be at most 50 characters';
        isValid = false;
    } else if (!isValidEmail(email)) {
        document.getElementById('email-error').textContent = 'Please enter a valid email';
        isValid = false;
    }

    // Validate phone (+ and digits, up to 20)
    if (phone) {
        if (!/^\+?[0-9]{1,20}$/.test(phone)) {
            document.getElementById('phone-error').textContent = 'Phone must be + and digits only (max 20)';
            isValid = false;
        }
    }
    
    // Validate subject
    if (!subject) {
        document.getElementById('subject-error').textContent = 'Please select a subject';
        isValid = false;
    }
    
    // Validate message
    if (!message) {
        document.getElementById('message-error').textContent = 'Message is required';
        isValid = false;
    } else if (message.length < 10) {
        document.getElementById('message-error').textContent = 'Message must be at least 10 characters';
        isValid = false;
    }
    
    return isValid;
}

// Authentication
function setupAuthForms() {
    const loginForm = document.getElementById('login-form-element');
    const signupForm = document.getElementById('signup-form-element');
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleLogin();
        });
    }
    
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleSignup();
        });
    }
    
    // Password strength checker
    const signupPassword = document.getElementById('signup-password');
    if (signupPassword) {
        signupPassword.addEventListener('input', checkPasswordStrength);
    }
}

function showLogin() {
    document.getElementById('login-form').classList.add('active');
    document.getElementById('signup-form').classList.remove('active');
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-btn')[0].classList.add('active');
}

function showSignup() {
    document.getElementById('signup-form').classList.add('active');
    document.getElementById('login-form').classList.remove('active');
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-btn')[1].classList.add('active');
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function checkPasswordStrength() {
    const password = document.getElementById('signup-password').value;
    const strengthDiv = document.getElementById('password-strength');
    
    let strength = 0;
    let feedback = '';
    
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    switch (strength) {
        case 0:
        case 1:
        case 2:
            feedback = '<span class="strength-weak">Weak password</span>';
            break;
        case 3:
        case 4:
            feedback = '<span class="strength-medium">Medium password</span>';
            break;
        case 5:
            feedback = '<span class="strength-strong">Strong password</span>';
            break;
    }
    
    strengthDiv.innerHTML = feedback;
}

function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    if (password.length > 50) {
        showNotification('Password must be at most 50 characters', 'error');
        return;
    }
    
    // Simple validation (in real app, this would be server-side)
    if (email === 'admin@freshmart.et' && password === 'admin123') {
        currentUser = { email, role: 'admin', name: 'Admin User' };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showNotification('Admin login successful!', 'success');
        updateNavigation();
        setTimeout(() => {
            window.location.href = 'admin.html';
        }, 1500);
    } else if (email && password) {
        currentUser = { email, role: 'customer', name: 'Customer' };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showNotification('Login successful!', 'success');
        updateNavigation();
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        showNotification('Invalid credentials!', 'error');
    }
}

function handleSignup() {
    const firstName = document.getElementById('signup-firstname').value;
    const lastName = document.getElementById('signup-lastname').value;
    const email = document.getElementById('signup-email').value;
    const phone = document.getElementById('signup-phone').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const agreeTerms = document.getElementById('agree-terms').checked;
    
    // Validation
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword) {
        showNotification('Please fill in all fields!', 'error');
        return;
    }
    if (password.length > 50 || confirmPassword.length > 50) {
        showNotification('Password must be at most 50 characters', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    if (!agreeTerms) {
        showNotification('Please agree to the terms and conditions!', 'error');
        return;
    }
    
    // Simulate account creation
    showNotification('Creating account...', 'info');
    
    setTimeout(() => {
        currentUser = { 
            email, 
            role: 'customer', 
            name: `${firstName} ${lastName}`,
            phone 
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showNotification('Account created successfully!', 'success');
        updateNavigation();
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }, 2000);
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateNavigation();
    showNotification('Logged out successfully!', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

function isAdmin() {
    return currentUser && currentUser.role === 'admin';
}

// Navigation Management
function updateNavigation() {
    const authLink = document.getElementById('auth-link');
    const adminLink = document.getElementById('admin-link');
    
    if (currentUser) {
        // User is logged in
        if (authLink) {
            authLink.setAttribute('data-i18n', 'nav_logout');
            authLink.href = '#';
            authLink.onclick = (e) => {
                e.preventDefault();
                logout();
            };
        }
        
        // Show admin link if user is admin
        if (isAdmin() && adminLink) {
            adminLink.style.display = 'block';
        }
    } else {
        // User is not logged in
        if (authLink) {
            authLink.setAttribute('data-i18n', 'nav_login');
            authLink.href = 'login.html';
            authLink.onclick = null;
        }
        
        // Hide admin link
        if (adminLink) {
            adminLink.style.display = 'none';
        }
    }
    applyTranslations();
}

// Admin Dashboard
function loadAdminDashboard() {
    loadAdminProducts();
    updateAdminStats();
    setupProductForm();
    setupSiteSettings();
}

function loadAdminProducts() {
    const tableBody = document.getElementById('admin-products-table');
    if (!tableBody) return;
    const list = (Array.isArray(products) ? products.slice() : productsDefault.slice()).sort((a, b) => (a.id || 0) - (b.id || 0));
    tableBody.innerHTML = list.map(product => `
        <tr>
            <td><img src="${product.image}" alt="${product.name}"></td>
            <td>${getProductName(product)}</td>
            <td>${product.category}</td>
            <td>ETB ${product.price.toFixed(2)}</td>
            <td>${product.stock}</td>
            <td>${product.unit || 'none'}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editProduct(${product.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-btn" onclick="showDeleteModal(${product.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function updateAdminStats() {
    const totalProductsElement = document.getElementById('total-products');
    if (totalProductsElement) {
        totalProductsElement.textContent = products.length;
    }
}

function showAddProductModal() {
    const modal = document.getElementById('product-modal');
    const modalTitle = document.getElementById('modal-title');
    const form = document.getElementById('product-form');
    
    modalTitle.textContent = 'Add New Product';
    form.reset();
    document.getElementById('product-id').value = '';
    const preview = document.getElementById('product-image-preview');
    if (preview) { preview.src = ''; preview.style.display = 'none'; }
    modal.style.display = 'block';
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const modalTitle = document.getElementById('modal-title');
    
    modalTitle.textContent = 'Edit Product';
    document.getElementById('product-id').value = product.id;
    const n = product.name_i18n || {};
    const dn = (id, val) => { const el = document.getElementById(id); if (el) el.value = val || ''; };
    dn('product-name-en', n.en || product.name || '');
    dn('product-name-am', n.am || '');
    dn('product-name-om', n.om || '');
    dn('product-name-ti', n.ti || '');
    dn('product-name-so', n.so || '');
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-stock').value = product.stock;
    document.getElementById('product-image').value = product.image;
    const unitSel = document.getElementById('product-unit');
    if (unitSel) unitSel.value = product.unit || 'none';
    updateImagePreview(product.image);
    // Descriptions removed
    
    modal.style.display = 'block';
}

function setupProductForm() {
    const form = document.getElementById('product-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        saveProduct();
    });

    const urlInput = document.getElementById('product-image');
    const fileInput = document.getElementById('product-image-file');
    if (urlInput) {
        urlInput.addEventListener('input', () => {
            updateImagePreview(urlInput.value);
        });
    }
    if (fileInput) {
        fileInput.addEventListener('change', () => {
            const file = fileInput.files && fileInput.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = () => updateImagePreview(reader.result);
                reader.readAsDataURL(file);
            }
        });
    }
}

function saveProduct() {
    const id = document.getElementById('product-id').value;
    const nameEn = (document.getElementById('product-name-en') && document.getElementById('product-name-en').value) || (document.getElementById('product-name') && document.getElementById('product-name').value) || '';
    const nameAm = document.getElementById('product-name-am') ? document.getElementById('product-name-am').value : '';
    const nameOm = document.getElementById('product-name-om') ? document.getElementById('product-name-om').value : '';
    const nameTi = document.getElementById('product-name-ti') ? document.getElementById('product-name-ti').value : '';
    const nameSo = document.getElementById('product-name-so') ? document.getElementById('product-name-so').value : '';
    const category = document.getElementById('product-category').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const stock = parseInt(document.getElementById('product-stock').value);
    const unit = (document.getElementById('product-unit') && document.getElementById('product-unit').value) || 'none';
    const imageUrl = document.getElementById('product-image').value;
    // Descriptions removed
    const fileInput = document.getElementById('product-image-file');
    const file = fileInput && fileInput.files && fileInput.files[0];

    const enEl = document.getElementById('product-name-en');
    const amEl = document.getElementById('product-name-am');
    const omEl = document.getElementById('product-name-om');
    const tiEl = document.getElementById('product-name-ti');
    const soEl = document.getElementById('product-name-so');
    const priceEl = document.getElementById('product-price');
    const stockEl = document.getElementById('product-stock');
    const unitEl = document.getElementById('product-unit');
    [enEl, amEl, omEl, tiEl, soEl, priceEl, stockEl, unitEl].forEach(el => { if (el) el.classList.remove('invalid'); });

    const anyName = [nameEn, nameAm, nameOm, nameTi, nameSo].some(v => v && v.trim().length > 0);
    if (!anyName) {
        showNotification('Name is required in at least one language', 'error');
        [enEl, amEl, omEl, tiEl, soEl].forEach(el => { if (el) el.classList.add('invalid'); });
        return;
    }
    if (nameEn && !/^[A-Za-z\s]{1,50}$/.test(nameEn)) {
        showNotification('English name must be letters only, max 50 characters', 'error');
        if (enEl) enEl.classList.add('invalid');
        return;
    }
    if ([nameAm, nameOm, nameTi, nameSo].some(v => v && v.length > 50)) {
        showNotification('Non-English names must be at most 50 characters', 'error');
        [amEl, omEl, tiEl, soEl].forEach((el, i) => {
            const val = [nameAm, nameOm, nameTi, nameSo][i];
            if (el && val && val.length > 50) el.classList.add('invalid');
        });
        return;
    }
    if ([nameEn, nameAm, nameOm, nameTi, nameSo].some(v => /\d/.test(v || ''))) {
        showNotification('Product name must not contain numbers', 'error');
        [enEl, amEl, omEl, tiEl, soEl].forEach((el, i) => {
            const val = [nameEn, nameAm, nameOm, nameTi, nameSo][i];
            if (el && /\d/.test(val || '')) el.classList.add('invalid');
        });
        return;
    }
    if (!Number.isFinite(price) || isNaN(price)) {
        showNotification('Price must be a valid number', 'error');
        if (priceEl) priceEl.classList.add('invalid');
        return;
    }
    if (!Number.isInteger(stock) || stock < 0) {
        showNotification('Stock must be a valid integer', 'error');
        if (stockEl) stockEl.classList.add('invalid');
        return;
    }
    const allowedUnits = ['none','litre','kilo','single','packet'];
    if (!allowedUnits.includes(unit)) {
        showNotification('Please select a valid unit', 'error');
        if (unitEl) unitEl.classList.add('invalid');
        return;
    }

    const applySave = (finalImage) => {
        if (id) {
            const productIndex = products.findIndex(p => p.id === parseInt(id));
            if (productIndex !== -1) {
                products[productIndex] = {
                    ...products[productIndex],
                    name: nameEn || nameAm || nameOm || nameTi || nameSo,
                    name_i18n: {
                        ...(products[productIndex].name_i18n || {}),
                        ...(nameEn ? { en: nameEn } : {}),
                        ...(nameAm ? { am: nameAm } : {}),
                        ...(nameOm ? { om: nameOm } : {}),
                        ...(nameTi ? { ti: nameTi } : {}),
                        ...(nameSo ? { so: nameSo } : {})
                    },
                    category, price, stock, unit, image: finalImage || imageUrl
                };
            }
        } else {
            const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
            products.push({
                id: newId,
                name: nameEn || nameAm || nameOm || nameTi || nameSo,
                name_i18n: {
                    ...(nameEn ? { en: nameEn } : {}),
                    ...(nameAm ? { am: nameAm } : {}),
                    ...(nameOm ? { om: nameOm } : {}),
                    ...(nameTi ? { ti: nameTi } : {}),
                    ...(nameSo ? { so: nameSo } : {})
                },
                category, price, stock, unit, image: finalImage || imageUrl,
                featured: false
            });
        }
        document.getElementById('product-modal').style.display = 'none';
        try { localStorage.setItem('products', JSON.stringify(products)); } catch (_) {}
        loadAdminProducts();
        updateAdminStats();
        showNotification('Product saved successfully!', 'success');
    };

    if (file) {
        const reader = new FileReader();
        reader.onload = () => applySave(reader.result);
        reader.readAsDataURL(file);
    } else {
        applySave(null);
    }
}

function updateImagePreview(src) {
    const preview = document.getElementById('product-image-preview');
    if (!preview) return;
    if (src) {
        preview.src = src;
        preview.style.display = 'block';
    } else {
        preview.src = '';
        preview.style.display = 'none';
    }
}

function showDeleteModal(productId) {
    deleteProductId = productId;
    document.getElementById('delete-modal').style.display = 'block';
}

function closeDeleteModal() {
    deleteProductId = null;
    document.getElementById('delete-modal').style.display = 'none';
}

function confirmDelete() {
    if (deleteProductId) {
        const productIndex = products.findIndex(p => p.id === deleteProductId);
        if (productIndex !== -1) {
            products.splice(productIndex, 1);
            try { localStorage.setItem('products', JSON.stringify(products)); } catch (_) {}
            loadAdminProducts();
            updateAdminStats();
            showNotification('Product deleted successfully!', 'success');
        }
    }
    closeDeleteModal();
}

// Quick Action Functions
function viewOrders() {
    showNotification('Orders management coming soon!', 'info');
}

function viewCustomers() {
    showNotification('Customer management coming soon!', 'info');
}

function viewReports() {
    showNotification('Reports and analytics coming soon!', 'info');
}

// Modal Management
function setupModals() {
    // Close modals when clicking the X or outside
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('close') || e.target.classList.contains('modal')) {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                modal.style.display = 'none';
            });
        }
    });
    
    // Setup checkout form if on cart page
    if (getCurrentPage() === 'cart') {
        setupCheckoutForm();
    }
}

// Utility Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

// Animation helpers
function animateOnScroll() {
    const elements = document.querySelectorAll('.product-card, .category-card, .stat-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            }
        });
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize scroll animations
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(animateOnScroll, 100);
});

// Smooth scrolling for anchor links
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Performance optimization: Lazy loading for images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', setupLazyLoading);

// Service Worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

function loadHeroImage() {
    const img = document.getElementById('hero-image');
    const stored = localStorage.getItem('heroImage');
    if (img && stored) img.src = stored;
}

function setupSiteSettings() {
    const form = document.getElementById('site-settings-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('hero-image-file');
        const file = input && input.files && input.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                localStorage.setItem('heroImage', reader.result);
                showNotification(t('hero_image_saved'), 'success');
            };
            reader.readAsDataURL(file);
        }
    });
}
function getProductName(p) {
    const pack = p && p.name_i18n;
    if (pack && pack[currentLang]) return pack[currentLang];
    if (p && p.name) return p.name;
    if (pack) {
        const first = Object.values(pack).find(Boolean);
        if (first) return first;
    }
    return '';
}
