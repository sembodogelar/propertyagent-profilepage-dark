# Realty Template - User Guide

This guide explains how to customize your website content using the `config.json` file.  
You don’t need to edit any HTML — all your info (agent name, listings, contact details, and social links) can be changed from this file ('config.json').

## Folder Structure

/
├── index.html
├── style.css
├── config.json -> 'this is the file to edit the content' 
├── /images
└── /scripts
_____________________________________________________________________________________________________________

🏠 1. Editing Basic Information

Find this section inside `config.json`:

{
  "page-title": "Ray Sun Page",
    "logo-initial": "RS",
    "brand_name": "Ray Sun — Real Estate Agent",
    "brand_tagline": "Austin, TX • Residential & Commercial Properties",
    "hero_tagline": "Helping families find their perfect Dallas home — quickly, calmly, confidently.",
    "hero_subtagline": "Local market expert with a design-forward approach to home staging and targeted      marketing. I lead strategy so you make the right move with confidence.",
}

Parts Explanation:

"page-title" → Browser tab title
"logo-initial" → Text logo icon
"brand_name" → Company name
"brand_tagline" → Small text below logo
"hero_tagline" / "hero_subtagline" → Text in the top hero banner

Example:

Let's saya you want to change the "brand name",

    original line: "brand_name": "Riley Park Realty",
    after editing: "brand_name": "Mike Greenwood Realty",

the page will automatically changed the "brand_name".
_____________________________________________________________________________________________________________

👤 2. Agent Profile

    "agent_name": "Riley Park",
    "agent_title": "Austin Real Estate Expert",
    "bio": "Helping families find their dream home in Austin with passion and expertise.",
    "profile_image": "IMAGES/agent-profile-photo.jpg",

For "profile_image" edit or crop your profile photo into photos example(agent-profile-photo.jpg) proportion inside the 'IMAGES' folder. Save the your images in JPG or PNG format. Make sure the file name you enter into `config.json` the same with the profile photo file name.
_____________________________________________________________________________________________________________

💬 3. Contact Info (Header)

"phone": "+1 (123) 456-7890",
"email": "riley@domain.com",
_____________________________________________________________________________________________________________

🏷️ 4. Badges & Stats (small rounded label)

"badges": ["Top Agent 2024", "NAR Member", "25+ Sold", "Luxury Certified"],

You can remove and changed badge. This web page layout works best for maximum 4 badges.

"stats": [
        {
            "count": "25+",
            "label": "Homes Sold"
        },
        {
            "count": "4.9",
            "label": "Client Rating"
        },
        {
            "count": "8",
            "label": "Years Experience"
        },
        {
            "count": "100+",
            "label": "Happy Clients"
        }

    ],

stats → Appears as bold numbers with labels in your “About” section.

You can remove and changed stats as you need. This web page layout works best for maximum 4 badges.
_____________________________________________________________________________________________________________

🏡 5. Featured Listings

"listings": [
        {
            "image": "IMAGES/feature-listing1.jpg",
            "title": "Modern Semi Studio — Hyde Park",
            "price": "$525,000",
            "meta": "4 bed • 3 bath • 2,650 sqft"
        },
        {
            "image": "IMAGES/feature-listing2.jpg",
            "title": "Contemporary Bungalow — Zilker",
            "price": "$1,050,000",
            "meta": "3 bed • 2 bath • 1,820 sqft"
        },
        {
            "image": "IMAGES/feature-listing3.jpg",
            "title": "Luxury Townhome — Downtown",
            "price": "$1,295,000",
            "meta": "3 bed • 2.5 bath • 2,050 sqft"
        }
    ],

Add or remove as many listings as needed.
Just make sure each has an image, title, price, and meta.

For "listings" image, edit or crop your profile photo into photos example(IMAGES/feature-listing1.jpg) proportion inside the 'IMAGES' folder. Save the your images in JPG or PNG format. Make sure the file name you enter into `config.json` the same with the profile photo file name.
_____________________________________________________________________________________________________________

🧭 6. Offerings

"offerings": [
        "Buyer Representation",
        "Seller Strategy & Valuation",
        "Staging & Visual Marketing",
        "Negotiation & Transaction Management"
    ],


→ Appears as badges under the “What I Offer” section.

Add and remove offerings as you needed.
_____________________________________________________________________________________________________________

💬 7. Testimonials

"testimonials": [
        {
            "quote": "Riley made selling our home stress-free and even fun. Her strategy got us 3 offers in 48 hours!",
            "client": "The Martinez Family"
        },
        {
            "quote": "As first-time buyers, we were nervous — but Riley guided us every step with confidence and care.",
            "client": "Alex & Jordan"
        },
        {
            "quote": "I’ve worked with several agents before, but Riley’s marketing approach was on another level.",
            "client": "Chris P."
        }
    ],

Each testimonial is a slide in the carousel.
You can add more — they’ll auto-scroll.
_____________________________________________________________________________________________________________

📞 8. Contact Section

"contactSection": {
        "enabled": true,
        "title": "Contact & Bookings",
        "introText": "Let's connect! Use WhatsApp for fast replies or book a 20-minute intro call.",
        "whatsapp": {
            "enabled": true,
            "label": "WhatsApp",
            "link": "https://wa.me/11234567890"
        },
        "schedule": {
        "enabled": true,
        "label": "Schedule Call",
        "link": "#"
        },
        "office": {
            "showOffice": true,
            "address": "123 Realty Ave, Austin, TX 78701",
            "brokerage": "Ray White Realty"
        }
    },

Here you can hide one of the element in the ContactSection:

Example you want to disable (hide) the office address:

"showoffice": true, -> 'true' means it's unhide

change this line into this to hide:

"showoffice": false,

Other elements you can change include:

"title": "Contact & Bookings",
"introText": "Let's connect! Use WhatsApp for fast replies or book a 20-minute intro call.",
_____________________________________________________________________________________________________________

🌐 9. Footer Social Links

  "footer": {
        "text": "© 2025 Riley Park • Licensed Realtor",
        "socials": [
            { "name": "Instagram", "url": "https://instagram.com/rileypark" },
            { "name": "LinkedIn", "url": "https://linkedin.com/in/rileypark" },
            { "name": "Zillow", "url": "https://zillow.com/profile/rileypark" }
    ]
    }

Change the links/url of your social media











