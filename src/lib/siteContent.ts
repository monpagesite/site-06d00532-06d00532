export interface ServiceCard {
  id: string;
  iconName: string;
  titleTamil: string;
  titleEnglish: string;
  descriptionTamil: string;
  descriptionEnglish: string;
  price: string;
}

export interface TestimonialCard {
  id: string;
  nameTamil: string;
  nameEnglish: string;
  location: string;
  testimonialTamil: string;
  testimonialEnglish: string;
  rating: number;
  image: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  category: string;
}

export const siteContent = {
  businessName: {
    tamil: "மல்லிகை அழகு நிலையம்",
    english: "Mallikai Beauty Salon"
  },
  
  hero: {
    badge: {
      tamil: "சென்னையின் நம்பகமான அழகு நிலையம்",
      english: "Chennai's Trusted Beauty Salon",
      subtitle: "Since 2015"
    },
    headline: {
      line1Tamil: "உங்கள் சிறப்பு நாளுக்கு",
      line2Tamil: "சிறப்பான அழகு",
      english: "Exceptional Beauty for Your Special Day"
    },
    subtext: {
      tamil: "மணமகள் அலங்காரம், முகப்பராமரிப்பு, கூந்தல் வடிவமைப்பு — அனுபவம் வாய்ந்த நிபுணர்களால் பாரம்பரிய மற்றும் நவீன முறைகளில்",
      english: "Expert bridal styling, facials, and hair design — where tradition meets modern technique"
    },
    cta: {
      primary: "இப்போதே முன்பதிவு செய்யுங்கள்",
      primaryEnglish: "Book Now",
      phone: "அழைக்க: 044-1234-5678",
      phoneNumber: "044-1234-5678"
    },
    image: {
      url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=80",
      alt: "மல்லிகை அழகு நிலையம் bridal makeup artist styling a Tamil bride"
    }
  },

  services: {
    label: "எங்கள் சேவைகள்",
    labelEnglish: "Our Services",
    heading: "உங்களுக்கான சிறப்பு சேவைகள்",
    headingEnglish: "Specialized Services for You",
    subtext: "பாரம்பரிய அழகுடன் நவீன தொழில்நுட்பம்",
    subtextEnglish: "Traditional Beauty with Modern Technique",
    cards: [
      {
        id: "bridal",
        iconName: "Sparkles",
        titleTamil: "திருமண அலங்காரம்",
        titleEnglish: "Complete Bridal Transformation",
        descriptionTamil: "முழுமையான மணமகள் மேக்கப், கூந்தல் அலங்காரம், சேலை அணிவிப்பு மற்றும் நகை அமைப்பு — உங்கள் கனவு திருமணத்திற்கு",
        descriptionEnglish: "Full bridal makeup, hair design, saree draping, and jewelry styling for your dream wedding",
        price: "₹8,000 முதல்"
      },
      {
        id: "facial",
        iconName: "Sparkle",
        titleTamil: "முகப்பராமரிப்பு",
        titleEnglish: "Skin Care & Facials",
        descriptionTamil: "தரமான தயாரிப்புகளுடன் முக சுத்தம், ஃபேஷியல், பிளீச் மற்றும் தோல் பராமரிப்பு சிகிச்சைகள்",
        descriptionEnglish: "Deep cleansing facials, bleach, and skin treatments using premium products",
        price: "₹1,200 முதல்"
      },
      {
        id: "hair",
        iconName: "Scissors",
        titleTamil: "கூந்தல் வடிவமைப்பு",
        titleEnglish: "Hair Cutting & Styling",
        descriptionTamil: "அனுபவம் வாய்ந்த நிபுணர்களால் கூந்தல் வெட்டுதல், ஸ்டைலிங், கலரிங் மற்றும் சிகிச்சைகள்",
        descriptionEnglish: "Expert hair cutting, styling, coloring, and treatments by skilled professionals",
        price: "₹800 முதல்"
      },
      {
        id: "haldi",
        iconName: "Flower2",
        titleTamil: "மஞ்சள் நீராட்டு",
        titleEnglish: "Traditional Haldi Preparation",
        descriptionTamil: "மஞ்சள் நீராட்டு விழாவிற்கான சிறப்பு அலங்காரம் மற்றும் பூ அலங்கார சேவைகள்",
        descriptionEnglish: "Special makeup and floral decoration services for traditional haldi ceremonies",
        price: "₹3,500 முதல்"
      },
      {
        id: "mehendi",
        iconName: "Hand",
        titleTamil: "மருதாணி வடிவமைப்பு",
        titleEnglish: "Mehendi Design",
        descriptionTamil: "பாரம்பரிய மற்றும் நவீன மருதாணி வடிவங்கள் — திருமணம் மற்றும் விழாக்களுக்கு",
        descriptionEnglish: "Traditional and contemporary mehendi designs for weddings and special occasions",
        price: "₹2,000 முதல்"
      }
    ] as ServiceCard[]
  },

  gallery: {
    label: "எங்கள் பணிகள்",
    labelEnglish: "Our Work",
    heading: "மாற்றங்கள் பார்க்கவும்",
    headingEnglish: "See the Transformation",
    subtext: "உண்மையான வாடிக்கையாளர்களின் முன் மற்றும் பின் புகைப்படங்கள்",
    subtextEnglish: "Real client transformations - before and after",
    images: [
      {
        id: "gallery-1",
        url: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
        alt: "Bridal makeup transformation",
        category: "bridal"
      },
      {
        id: "gallery-2",
        url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
        alt: "Hair styling design",
        category: "hair"
      },
      {
        id: "gallery-3",
        url: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80",
        alt: "Traditional Tamil bridal look",
        category: "bridal"
      },
      {
        id: "gallery-4",
        url: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=800&q=80",
        alt: "Mehendi design close-up",
        category: "mehendi"
      },
      {
        id: "gallery-5",
        url: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
        alt: "Facial treatment session",
        category: "facial"
      },
      {
        id: "gallery-6",
        url: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=800&q=80",
        alt: "Wedding makeup artistry",
        category: "bridal"
      }
    ] as GalleryImage[]
  },

  testimonials: {
    label: "வாடிக்கையாளர் கருத்துக்கள்",
    labelEnglish: "Client Reviews",
    heading: "எங்கள் வாடிக்கையாளர்கள் என்ன சொல்கிறார்கள்",
    headingEnglish: "What Our Clients Say",
    subtext: "நூற்றுக்கணக்கான மகிழ்ச்சியான வாடிக்கையாளர்களிடமிருந்து",
    subtextEnglish: "From hundreds of happy clients across Chennai",
    cards: [
      {
        id: "testimonial-1",
        nameTamil: "பிரியா ராமசாமி",
        nameEnglish: "Priya Ramasamy",
        location: "T. Nagar, Chennai",
        testimonialTamil: "என் திருமணத்திற்கு மல்லிகை அழகு நிலையத்தைத் தேர்ந்தெடுத்தது என் வாழ்வின் சிறந்த முடிவுகளில் ஒன்று. நிபுணத்துவம் மற்றும் அக்கறையுடன் என்னை ஒரு அழகான மணமகளாக மாற்றினார்கள்!",
        testimonialEnglish: "Choosing Mallikai for my wedding was one of the best decisions. Their expertise and care transformed me into a beautiful bride!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "testimonial-2",
        nameTamil: "கீதா குமார்",
        nameEnglish: "Geetha Kumar",
        location: "Anna Nagar, Chennai",
        testimonialTamil: "10 ஆண்டுகளாக நான் இங்கு வருகிறேன். சிறந்த சேவை, தூய்மை மற்றும் நட்பான சூழல். கூந்தல் மற்றும் முக சிகிச்சைகள் அற்புதமானவை!",
        testimonialEnglish: "I've been coming here for 10 years. Best service, cleanliness, and friendly atmosphere. Hair and facial treatments are amazing!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80"
      },
      {
        id: "testimonial-3",
        nameTamil: "அனிதா சங்கர்",
        nameEnglish: "Anitha Shankar",
        location: "Adyar, Chennai",
        testimonialTamil: "மஞ்சள் நீராட்டு மற்றும் மருதாணி சேவைகள் மிகச்சிறந்தவை. பாரம்பரிய வடிவமைப்புகளை நவீன தொடுதலுடன் செய்கிறார்கள். மிகவும் பரிந்துரைக்கிறேன்!",
        testimonialEnglish: "The haldi and mehendi services are outstanding. They blend traditional designs with modern touches. Highly recommend!",
        rating: 5,
        image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80"
      }
    ] as TestimonialCard[]
  },

  about: {
    label: "எங்களை பற்றி",
    labelEnglish: "About Us",
    heading: "2015 முதல் சென்னையின் நம்பகமான அழகு பங்காளர்",
    headingEnglish: "Chennai's Trusted Beauty Partner Since 2015",
    content: {
      paragraph1Tamil: "மல்லிகை அழகு நிலையம் சென்னையில் 2015 ஆம் ஆண்டு தொடங்கப்பட்டது. எங்கள் நோக்கம் பாரம்பரிய தமிழ் அழகு நுட்பங்களை நவீன சௌந்தரிய சிகிச்சைகளுடன் இணைப்பதாகும்.",
      paragraph1English: "Mallikai Beauty Salon was established in Chennai in 2015. Our mission is to blend traditional Tamil beauty techniques with modern cosmetic treatments.",
      paragraph2Tamil: "அனுபவம் வாய்ந்த மற்றும் சான்றிதழ் பெற்ற நிபுணர்களின் எங்கள் குழு ஒவ்வொரு வாடிக்கையாளருக்கும் தனிப்பட்ட கவனம் மற்றும் சிறந்த சேவையை வழங்குகிறது.",
      paragraph2English: "Our team of experienced and certified professionals provides personalized attention and excellent service to every client."
    },
    stats: [
      {
        number: "2000+",
        labelTamil: "மகிழ்ச்சியான மணமகள்கள்",
        labelEnglish: "Happy Brides"
      },
      {
        number: "9+",
        labelTamil: "வருட அனுபவம்",
        labelEnglish: "Years Experience"
      },
      {
        number: "15+",
        labelTamil: "நிபுண நிபுணர்கள்",
        labelEnglish: "Expert Professionals"
      },
      {
        number: "5000+",
        labelTamil: "வாடிக்கையாளர்கள்",
        labelEnglish: "Satisfied Clients"
      }
    ],
    image: {
      url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80",
      alt: "Mallikai Beauty Salon interior and team"
    }
  },

  contact: {
    label: "தொடர்பு கொள்ளுங்கள்",
    labelEnglish: "Contact Us",
    heading: "உங்கள் அழகு பயணத்தைத் தொடங்குங்கள்",
    headingEnglish: "Start Your Beauty Journey",
    subtext: "முன்பதிவு செய்ய அல்லது விசாரிக்க எங்களை தொடர்பு கொள்ளுங்கள்",
    subtextEnglish: "Get in touch to book an appointment or ask any questions",
    form: {
      nameTamil: "உங்கள் பெயர்",
      nameEnglish: "Your Name",
      phoneTamil: "தொலைபேசி எண்",
      phoneEnglish: "Phone Number",
      serviceTamil: "சேவை",
      serviceEnglish: "Service",
      messageTamil: "உங்கள் செய்தி",
      messageEnglish: "Your Message",
      submitTamil: "முன்பதிவு அனுப்பவும்",
      submitEnglish: "Send Booking Request"
    },
    details: {
      addressTamil: "முகவரி",
      addressEnglish: "Address",
      address: "123 Main Street, T. Nagar, Chennai - 600017",
      phoneTamil: "தொலைபேசி",
      phoneEnglish: "Phone",
      phone: "044-1234-5678",
      whatsapp: "+91 98765 43210",
      emailTamil: "மின்னஞ்சல்",
      emailEnglish: "Email",
      email: "hello@mallikabeauty.com",
      hoursTamil: "நேரம்",
      hoursEnglish: "Hours",
      hours: [
        "Monday - Saturday: 9:00 AM - 8:00 PM",
        "Sunday: 10:00 AM - 6:00 PM"
      ]
    }
  },

  footer: {
    tagline: {
      tamil: "உங்கள் அழகு, எங்கள் பணி",
      english: "Your Beauty, Our Passion"
    },
    quickLinks: {
      heading: "Quick Links",
      headingTamil: "விரைவு இணைப்புகள்",
      links: [
        { label: "Services", labelTamil: "சேவைகள்", href: "#services" },
        { label: "Gallery", labelTamil: "தொகுப்பு", href: "#gallery" },
        { label: "About", labelTamil: "எங்களை பற்றி", href: "#about" },
        { label: "Contact", labelTamil: "தொடர்பு", href: "#contact" }
      ]
    },
    services: {
      heading: "Services",
      headingTamil: "சேவைகள்",
      items: [
        { label: "Bridal Makeup", labelTamil: "மணமகள் மேக்கப்" },
        { label: "Facial Treatments", labelTamil: "முக சிகிச்சை" },
        { label: "Hair Styling", labelTamil: "கூந்தல் அலங்காரம்" },
        { label: "Mehendi Design", labelTamil: "மருதாணி" }
      ]
    },
    social: {
      heading: "Follow Us",
      headingTamil: "எங்களை பின்தொடரவும்",
      links: [
        { platform: "Facebook", url: "https://facebook.com" },
        { platform: "Instagram", url: "https://instagram.com" },
        { platform: "WhatsApp", url: "https://wa.me/919876543210" }
      ]
    },
    copyright: {
      text: "© 2024 மல்லிகை அழகு நிலையம். All rights reserved.",
      textEnglish: "© 2024 Mallikai Beauty Salon. All rights reserved."
    }
  }
};
