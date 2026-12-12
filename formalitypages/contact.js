document.addEventListener('DOMContentLoaded', function () {
    // --- TRANSLATION LOGIC ---

    const translations = {
        en: {
            // Navigation (for reused header)
            navSpecialities: "Specialities",
            navTherapy: "The Therapy",
            navAbout: "About Me",
            navCollabs: "Collaborations",
            navImpact: "Our Impact",
            navContact: "Contact",
            navSpecialitiesMobile: "Specialities",
            navTherapyMobile: "The Therapy",
            navAboutMobile: "About Me",
            navCollabsMobile: "Collaborations",
            navImpactMobile: "Our Impact",
            navContactMobile: "Contact",
            
				// Footer
				footerSlogan: "Restoring True Health.",
				footerEmailLabel: "Email:",
				footerPhoneLabel: "Phone:",
				footerInstaLabel: "Instagram:",
				footerYtLabel: "YouTube:",
				footerLiLabel: "LinkedIn:",
				footerLiName: "Narayani Mhetre",
				footerCopyright: "&copy; 2025 CSTwithNarayani - All Rights Reserved.",
			footerLinkCancellations: "Cancellations & Refunds",
            footerLinkTerms: "Terms & Conditions",
            footerLinkShipping: "Shipping Policy",
            footerLinkPrivacy: "Privacy Policy",
            footerLinkContact: "Contact Us",	

            // --- Contact Page Specific Content ---
            contactTitle: "Contact Us",
            contactSubtitle: "We're here to answer your questions and support your Health Journey",
            contactIntro: "Welcome to CSTwithNarayani. Whether you're ready to book your first session, have questions about Craniosacral Therapy, or need assistance with an existing booking, we're here to help.",
            contactH2_1: "Get in Touch",
            contactEmailLabel: "Email",
            contactEmail: "connect@cstwithnarayani.com",
            contactEmailDesc: "Best for: General inquiries, detailed questions, document sharing",
            contactEmailTime: "Response time: Within 24 hours on business days",
            contactPhoneLabel: "Phone / WhatsApp",
            contactPhone: "+91 9529618315",
            contactPhoneDesc: "Best for: Quick questions, appointment confirmations, urgent matters",
            contactPhonePref: "WhatsApp preferred for faster response",
            contactBookingBox_strong: "For Booking CST Sessions:",
            contactBookingBox_text: "We highly recommend using WhatsApp for the fastest response. Click the button below or message us at +91 9529618315 with \"Hello Narayani mam. I want CST session.\"",
            contactCta_h3: "Ready to Book a Session?",
            contactCta_p: "Take the first step toward healing and wellness",
            contactCta_btn: "Book via WhatsApp",
            contactH2_2: "Business Hours & Availability",
            contactT1_th1: "Day",
            contactT1_th2: "Availability",
            contactT1_r1_td1: "Monday - Saturday",
            contactT1_r1_td2: "9:00 AM - 6:00 PM",
            contactT1_r2_td1: "Sunday",
            contactT1_r2_td2: "By Appointment Only",
            contactT1_r3_td1: "Public Holidays",
            contactT1_r3_td2: "Closed (Emergency consultations may be arranged)",
            contactCapacity_strong: "Session Capacity:",
            contactCapacity_text: "Ms. Narayani Mhetre conducts a maximum of 5 CST sessions per day to ensure the highest quality, personalized care for each client. We recommend booking in advance, especially for weekend slots.",
            contactH2_3: "Service Locations",
            contactLoc1_h4: "Pune (Primary Location)",
            contactLoc1_p1: "Areas Covered:",
            contactLoc1_li1: "PCMC",
            contactLoc1_li2: "Loni Kalbhor",
            contactLoc1_li3: "Hadapsar",
            contactLoc1_li4: "Akurdi",
            contactLoc1_li5: "Vimaan Nagar",
            contactLoc1_strong: "Special Partnership:",
            contactLoc1_p2: "Dr. Mulay Super Speciality Hospital<br>BT Kawade Road, Pune",
            contactLoc2_h4: "Sangli",
            contactLoc2_p1: "<strong>Frequency:</strong> Monthly visits",
            contactLoc2_p2: "<strong>Schedule:</strong> Dates announced in advance",
            contactLoc2_p3: "<strong>Collaboration:</strong> Dr. Sharma (Pediatric Specialist)",
            contactLoc2_p4: "Contact us for upcoming Sangli camp dates",
            contactLoc3_h4: "Satara",
            contactLoc3_p1: "<strong>Frequency:</strong> Monthly visits",
            contactLoc3_p2: "<strong>Schedule:</strong> Dates announced in advance",
            contactLoc3_p3: "<strong>Collaboration:</strong> Holistic Wellness Center",
            contactLoc3_p4: "Contact us for upcoming Satara camp dates",
            contactHome_h4: "Home Visits Available",
            contactHome_p1: "We provide home CST sessions on a case-by-case basis across all service locations. Home visits are particularly beneficial for:",
            contactHome_li1: "Clients with mobility challenges",
            contactHome_li2: "Post-surgical recovery patients",
            contactHome_li3: "Pregnant women in advanced stages",
            contactHome_li4: "Children with special needs",
            contactHome_li5: "Elderly clients",
            contactHome_p2: "Additional travel charges may apply. Please inquire when booking.",
            contactH2_4: "Follow Us on Social Media",
            contactSocial_p: "You can reach out to us on LinkedIn, Instagram as well as our WhatsApp. Stay connected with wellness tips, CST insights, client stories, and updates about our services",
            contactSocial_ig: "Instagram @cstwithnarayani",
            contactSocial_yt: "YouTube @cstwithnarayani",
            contactSocial_li: "LinkedIn - Narayani Mhetre",
            contactH2_5: "What to Include in Your Message",
            contactInclude_p: "To help us assist you better, please include the following information when contacting us:",
            contactInclude_h1: "For New Clients Booking a Session:",
            contactInclude_li1_1: "Your full name and age",
            contactInclude_li1_2: "Contact number and email",
            contactInclude_li1_3: "Preferred location (Pune/Sangli/Satara or home visit)",
            contactInclude_li1_4: "Primary health concern or reason for seeking CST",
            contactInclude_li1_5: "Preferred dates and times",
            contactInclude_li1_6: "Any urgent health considerations",
            contactInclude_h2: "For Existing Clients:",
            contactInclude_li2_1: "Your name and previous booking reference (if available)",
            contactInclude_li2_2: "Nature of your inquiry (rescheduling, follow-up, questions, etc.)",
            contactInclude_li2_3: "Current booking details if relevant",
            contactInclude_h3: "For Healthcare Professionals & Collaborations:",
            contactInclude_li3_1: "Your name, qualification, and organization",
            contactInclude_li3_2: "Nature of collaboration inquiry",
            contactInclude_li3_3: "Contact details and preferred communication method",
            contactInclude_li3_4: "Brief description of potential partnership",
            contactInclude_h4: "For Media, Press, or Educational Inquiries:",
            contactInclude_li4_1: "Your name and organization",
            contactInclude_li4_2: "Purpose of inquiry",
            contactInclude_li4_3: "Deadline or timeframe (if applicable)",
            contactH2_6: "Frequently Asked Questions",
            contactFaq1_q: "Q: How quickly will I receive a response?",
            contactFaq1_a: "A: We aim to respond to all inquiries within 24 hours on business days (Monday-Saturday). WhatsApp messages typically receive faster responses. For urgent matters, please call directly.",
            contactFaq2_q: "Q: Can I book a session directly through this contact page?",
            contactFaq2_a: "A: While you can initiate a booking request via email or phone, final booking confirmation requires payment through our website at <a href=\"https\" target=\"_blank\" class=\"text-[#295870] hover:underline\">https://cstwithnarayani.com</a>. We'll guide you through the process.",
            contactFaq3_q: "Q: What languages do you communicate in?",
            contactFaq3_a: "A: We communicate in English, Hindi, and Marathi. Please feel free to contact us in the language you're most comfortable with.",
            contactFaq4_q: "Q: Do you offer phone or video consultations?",
            contactFaq4_a: "A: Initial consultations and follow-up discussions can be conducted via phone or video call. However, CST sessions themselves must be conducted in person, as they require hands-on treatment.",
            contactFaq5_q: "Q: How far in advance should I book?",
            contactFaq5_a: "A: We recommend booking at least 3-7 days in advance, especially for weekend slots. For Sangli and Satara locations, book as soon as monthly dates are announced, as slots fill up quickly.",
            contactFaq6_q: "Q: What if I need to cancel or reschedule?",
            contactFaq6_a: "A: Please refer to our Cancellation & Refunds Policy for detailed terms. Generally, contact us as soon as possible—the earlier you notify us, the more flexible we can be. See our policy page for specific timeframes and refund structures.",
            contactFaq7_q: "Q: Can family members attend the session with me?",
            contactFaq7_a: "A: For pediatric clients (under 16), a parent or guardian must be present. For adult clients, we generally recommend sessions be conducted one-on-one for optimal therapeutic benefit, but accommodations can be made for special circumstances.",
            contactH2_7: "For Technical Website Issues",
            contactTech_p1: "If you're experiencing technical difficulties with our website, booking system, or payment processing:",
            contactTech_li1: "Email us at connect@cstwithnarayani.com with \"Website Issue\" in the subject line",
            contactTech_li2: "Describe the problem in detail (what you were trying to do, error messages, etc.)",
            contactTech_li3: "Include your browser type and device information",
            contactTech_li4: "Attach screenshots if possible",
            contactTech_p2: "We'll work with our technical team to resolve the issue promptly and assist you with your booking through alternative means if necessary.",
            contactH2_8: "Feedback and Testimonials",
            contactFeedback_p1: "We value your feedback and love hearing about your Health Journey. If you'd like to:",
            contactFeedback_li1: "<strong>Share your experience:</strong> Email us your story or testimonial",
            contactFeedback_li2: "<strong>Provide feedback:</strong> Help us improve our services with your suggestions",
            contactFeedback_li3: "<strong>Leave a review:</strong> We appreciate reviews on our social media platforms",
            contactFeedback_p2: "All testimonials are shared only with explicit written consent. Your privacy is always protected.",
            contactH2_9: "Professional Inquiries",
            contactProf_h1: "For Healthcare Professionals",
            contactProf_p1: "If you're a doctor, hospital, wellness center, or healthcare professional interested in:",
            contactProf_li1: "Referring patients for CST treatment",
            contactProf_li2: "Establishing a collaboration or partnership",
            contactProf_li3: "Learning more about CST integration with conventional medicine",
            contactProf_li4: "Hosting a CST workshop or camp",
            contactProf_p2: "Please email us at connect@cstwithnarayani.com with \"Professional Inquiry\" in the subject line. We'll schedule a dedicated consultation to discuss potential collaboration.",
            contactMedia_h1: "For Media and Press",
            contactMedia_p1: "For media inquiries, interview requests, or press releases, please contact us at connect@cstwithnarayani.com with \"Media Inquiry\" in the subject line. Please include your deadline and publication/platform information.",
            contactH2_10: "Emergency Situations",
            contactEmerg_strong: "Important Notice:",
            contactEmerg_text: "Craniosacral Therapy is a complementary wellness therapy, not emergency medical care. If you are experiencing a medical emergency, please:",
            contactEmerg_li1: "Call emergency services immediately (dial 108 or 112 in India)",
            contactEmerg_li2: "Visit the nearest hospital emergency department",
            contactEmerg_li3: "Contact your primary physician",
            contactEmerg_p2: "CST can support your recovery after medical stabilization, but it is not a substitute for urgent medical intervention.",
            contactH2_11: "Privacy and Confidentiality",
            contactPrivacy_p1: "All communications with CSTwithNarayani are treated with strict confidentiality. Your personal and health information is protected under our Privacy Policy. We will:",
            contactPrivacy_li1: "Never share your contact information with third parties",
            contactPrivacy_li2: "Use your information only for providing services and responding to inquiries",
            contactPrivacy_li3: "Maintain secure storage of all communications",
            contactPrivacy_li4: "Respect your communication preferences",
            contactPrivacy_p2: "For full details, please review our <a href=\"privacy.html\" class=\"text-[#295870] font-bold hover:underline\">Privacy Policy</a>.",
            contactH2_12: "Office Information",
            contactOffice_h3: "CSTwithNarayani",
            contactOffice_p1: "<strong>Registered Therapist:</strong> Ms. Narayani Mhetre",
            contactOffice_p2: "<strong>Registration No:</strong>(PACT) 1356",
            contactOffice_p3: "<strong>Professional Affiliation:</strong> Pacific Association of Craniosacral Therapists",
            contactOffice_p4: "<strong>Specialization:</strong> Advanced CST with Specialization in Fascia",
            contactOffice_p5: "<strong>Primary Location:</strong> Pune, Maharashtra, India",
            contactOffice_p6: "<strong>Website:</strong> <a href=\"https\" target=\"_blank\" class=\"text-[#295870] hover:underline\">https://cstwithnarayani.com</a>",
            contactFinal_h3: "We Look Forward to Hearing From You",
            contactFinal_p: "Whether you're taking your first step toward healing or continuing your wellness journey, we're here to support you.",
            contactFinal_btn: "Start Your Health Journey"
        },
        mr: {
            // --- TODO: Add Marathi Translations Here ---
            // Navigation (for reused header)
            navSpecialities: "आमची वैशिष्ट्ये",
            navTherapy: "थेरपीविषयी माहिती",
            navAbout: "माझी ओळख",
            navCollabs: "सहयोग",
            navImpact: "थेरपी प्रभाव",
            navContact: "संपर्क",
            navSpecialitiesMobile: "आमची वैशिष्ट्ये",
            navTherapyMobile: "थेरपीविषयी माहिती",
            navAboutMobile: "माझी ओळख",
            navCollabsMobile: "सहयोग",
            navImpactMobile: "थेरपी प्रभाव",
            navContactMobile: "संपर्क",
            
				// Footer
				footerSlogan: "खरे आरोग्य पुनर्संचयित करूया.",
				footerEmailLabel: "ईमेल:",
				footerPhoneLabel: "फोन:",
				footerInstaLabel: "इन्स्टाग्राम:",
				footerYtLabel: "यूट्यूब:",
				footerLiLabel: "लिंक्डइन:",
				footerLiName: "नारायणी म्हेत्रे",
				footerCopyright: "&copy; 2025 CSTwithNarayani - सर्व हक्क राखीव.",
								footerLinkCancellations: "रद्दीकरण",
            footerLinkTerms: "अटी आणि नियम",
            footerLinkShipping: "शिपिंग धोरण",
            footerLinkPrivacy: "गोपनीयता धोरण",
            footerLinkContact: "आमच्याशी संपर्क साधा",

            // --- Contact Page Specific Content (Marathi Placeholders) ---
            contactTitle: "आमच्याशी संपर्क साधा",
            contactSubtitle: "तुमच्या प्रश्नांची उत्तरे देण्यासाठी आणि तुमच्या आरोग्य प्रवासात मदत करण्यासाठी आम्ही येथे आहोत",
            contactIntro: "CSTwithNarayani मध्ये आपले स्वागत आहे. तुम्ही तुमचे पहिले सेशन बुक करण्यास तयार असाल, क्रेनिओसॅक्रल थेरपीबद्दल प्रश्न असतील, किंवा विद्यमान बुकिंगसाठी मदतीची आवश्यकता असेल, आम्ही मदतीसाठी येथे आहोत.",
            contactH2_1: "संपर्क साधा",
            contactEmailLabel: "ईमेल",
            contactEmail: "connect@cstwithnarayani.com",
            contactEmailDesc: "यासाठी सर्वोत्तम: सामान्य चौकशी, तपशीलवार प्रश्न, दस्तऐवज सामायिक करणे",
            contactEmailTime: "प्रतिसाद वेळ: व्यावसायिक दिवसांवर २४ तासांच्या आत",
            contactPhoneLabel: "फोन / व्हॉट्सॲप",
            contactPhone: "+91 9529618315",
            contactPhoneDesc: "यासाठी सर्वोत्तम: जलद प्रश्न, अपॉइंटमेंट कन्फर्मेशन, तातडीची प्रकरणे",
            contactPhonePref: "जलद प्रतिसादासाठी व्हॉट्सॲपला प्राधान्य",
            contactBookingBox_strong: "CST सेशन बुक करण्यासाठी:",
            contactBookingBox_text: "सर्वात जलद प्रतिसादासाठी आम्ही व्हॉट्सॲप वापरण्याची शिफारस करतो. खालील बटणावर क्लिक करा किंवा +91 9529618315 वर \"नमस्कार नारायणी मॅम. मला CST सेशन हवे आहे.\" असा संदेश पाठवा.",
            contactCta_h3: "सेशन बुक करण्यास तयार आहात?",
            contactCta_p: "आरोग्य आणि निरोगीपणाच्या दिशेने पहिले पाऊल टाका",
            contactCta_btn: "व्हॉट्सॲपद्वारे बुक करा",
            contactH2_2: "कामाचे तास आणि उपलब्धता",
            contactT1_th1: "दिवस",
            contactT1_th2: "उपलब्धता",
            contactT1_r1_td1: "सोमवार - शनिवार",
            contactT1_r1_td2: "सकाळी ९:०० - संध्याकाळी ६:००",
            contactT1_r2_td1: "रविवार",
            contactT1_r2_td2: "केवळ अपॉइंटमेंटने",
            contactT1_r3_td1: "सार्वजनिक सुट्ट्या",
            contactT1_r3_td2: "बंद (तातडीची सल्लामसलत व्यवस्था केली जाऊ शकते)",
            contactCapacity_strong: "सेशन क्षमता:",
            contactCapacity_text: "प्रत्येक क्लायंटला उच्च दर्जाची, वैयक्तिकृत काळजी मिळावी यासाठी  नारायणी म्हेत्रे दररोज जास्तीत जास्त ५ CST सेशन घेतात. आम्ही आगाऊ बुकिंग करण्याची शिफारस करतो, विशेषतः वीकेंड स्लॉटसाठी.",
            contactH2_3: "सेवा स्थाने",
            contactLoc1_h4: "पुणे (प्राथमिक ठिकाण)",
            contactLoc1_p1: "समाविष्ट क्षेत्रे:",
            contactLoc1_li1: "PCMC",
            contactLoc1_li2: "लोणी काळभोर",
            contactLoc1_li3: "हडपसर",
            contactLoc1_li4: "आकुर्डी",
            contactLoc1_li5: "विमान नगर",
            contactLoc1_strong: "विशेष भागीदारी:",
            contactLoc1_p2: "डॉ. मुळे सुपर स्पेशालिटी हॉस्पिटल<br>बी. टी. कवडे रोड, पुणे",
            contactLoc2_h4: "सांगली",
            contactLoc2_p1: "<strong>वारंवारता:</strong> मासिक भेटी",
            contactLoc2_p2: "<strong>वेळापत्रक:</strong> तारखा आगाऊ जाहीर केल्या जातात",
            contactLoc2_p3: "<strong>सहयोग:</strong> डॉ. शर्मा (बालरोग विशेषज्ञ)",
            contactLoc2_p4: "आगामी सांगली कॅम्पच्या तारखांसाठी संपर्क साधा",
            contactLoc3_h4: "सातारा",
            contactLoc3_p1: "<strong>वारंवारता:</strong> मासिक भेटी",
            contactLoc3_p2: "<strong>वेळापत्रक:</strong> तारखा आगाऊ जाहीर केल्या जातात",
            contactLoc3_p3: "<strong>सहयोग:</strong> होलिस्टिक वेलनेस सेंटर",
            contactLoc3_p4: "आगामी सातारा कॅम्पच्या तारखांसाठी संपर्क साधा",
            contactHome_h4: "घरी भेटी उपलब्ध",
            contactHome_p1: "आम्ही सर्व सेवा ठिकाणी केस-बाय-केस आधारावर घरी CST सेशन प्रदान करतो. घरी भेटी विशेषतः यांच्यासाठी फायदेशीर आहेत:",
            contactHome_li1: "ज्यांना चालण्याफिरण्यात अडचण आहे",
            contactHome_li2: "शस्त्रक्रियेनंतर बरे होणारे रुग्ण",
            contactHome_li3: "प्रगत टप्प्यातील गर्भवती महिला",
            contactHome_li4: "विशेष गरजा असलेली मुले",
            contactHome_li5: "ज्येष्ठ नागरिक",
            contactHome_p2: "अतिरिक्त प्रवास शुल्क लागू शकते. कृपया बुकिंग करताना चौकशी करा.",
            contactH2_4: "सोशल मीडियावर आम्हाला फॉलो करा",
            contactSocial_p: "तुम्ही आमच्याशी लिंक्डइन, इंस्टाग्राम तसेच व्हॉट्सॲप वर संपर्क करू शकता. वेलनेस टिप्स, CST इनसाइट्स (CST बद्दल माहिती), क्लायंटचे अनुभव आणि आमच्या सेवांबद्दलच्या अपडेट्ससाठी संपर्कात रहा.",
            contactSocial_ig: "इन्स्टाग्राम @cstwithnarayani",
            contactSocial_yt: "यूट्यूब @cstwithnarayani",
            contactSocial_li: "लिंक्डइन - नारायणी म्हेत्रे",
            contactH2_5: "तुमच्या संदेशात काय समाविष्ट करावे",
            contactInclude_p: "आम्हाला तुमची अधिक चांगली मदत करता यावी यासाठी, कृपया आमच्याशी संपर्क साधताना खालील माहिती समाविष्ट करा:",
            contactInclude_h1: "नवीन क्लायंट सेशन बुक करण्यासाठी:",
            contactInclude_li1_1: "तुमचे पूर्ण नाव आणि वय",
            contactInclude_li1_2: "संपर्क क्रमांक आणि ईमेल",
            contactInclude_li1_3: "पसंतीचे ठिकाण (पुणे/सांगली/सातारा किंवा घरी भेट)",
            contactInclude_li1_4: "प्राथमिक आरोग्य चिंता किंवा CST घेण्याचे कारण",
            contactInclude_li1_5: "पसंतीच्या तारखा आणि वेळा",
            contactInclude_li1_6: "कोणतीही तातडीची आरोग्य विचारात",
            contactInclude_h2: "विद्यमान क्लायंटसाठी:",
            contactInclude_li2_1: "तुमचे नाव आणि मागील बुकिंग संदर्भ (जर उपलब्ध असेल)",
            contactInclude_li2_2: "तुमच्या चौकशीचे स्वरूप (रीशेड्यूलिंग, फॉलो-अप, प्रश्न, इ.)",
            contactInclude_li2_3: "संबंधित असल्यास वर्तमान बुकिंग तपशील",
            contactInclude_h3: "आरोग्य व्यावसायिक आणि सहयोगासाठी:",
            contactInclude_li3_1: "तुमचे नाव, पात्रता आणि संस्था",
            contactInclude_li3_2: "सहयोग चौकशीचे स्वरूप",
            contactInclude_li3_3: "संपर्क तपशील आणि पसंतीची संवाद पद्धत",
            contactInclude_li3_4: "संभाव्य भागीदारीचे संक्षिप्त वर्णन",
            contactInclude_h4: "मीडिया, प्रेस किंवा शैक्षणिक चौकशीसाठी:",
            contactInclude_li4_1: "तुमचे नाव आणि संस्था",
            contactInclude_li4_2: "चौकशीचा हेतू",
            contactInclude_li4_3: "अंतिम मुदत किंवा वेळ (जर लागू असेल)",
            contactH2_6: "सतत विचारले जाणारे प्रश्न",
            contactFaq1_q: "प्रश्न: मला किती लवकर प्रतिसाद मिळेल?",
            contactFaq1_a: "उत्तर: आम्ही व्यावसायिक दिवसांवर (सोमवार-शनिवार) २४ तासांच्या आत सर्व चौकशींना प्रतिसाद देण्याचे ध्येय ठेवतो. व्हॉट्सॲप संदेशांना सामान्यतः जलद प्रतिसाद मिळतो. तातडीच्या प्रकरणांसाठी, कृपया थेट कॉल करा.",
            contactFaq2_q: "प्रश्न: मी या संपर्क पृष्ठाद्वारे थेट सेशन बुक करू शकतो का?",
            contactFaq2_a: "उत्तर: तुम्ही ईमेल किंवा फोनद्वारे बुकिंग विनंती सुरू करू शकता, परंतु अंतिम बुकिंग कन्फर्मेशनसाठी आमच्या वेबसाइट https://cstwithnarayani.com वर पेमेंट करणे आवश्यक आहे. आम्ही तुम्हाला प्रक्रियेत मार्गदर्शन करू.",
            contactFaq3_q: "प्रश्न: तुम्ही कोणत्या भाषांमध्ये संवाद साधता?",
            contactFaq3_a: "उत्तर: आम्ही इंग्रजी, हिंदी आणि मराठीमध्ये संवाद साधतो. कृपया तुम्हाला सर्वात सोयीस्कर वाटणाऱ्या भाषेत आमच्याशी संपर्क साधा.",
            contactFaq4_q: "प्रश्न: तुम्ही फोन किंवा व्हिडिओ सल्लामसलत ऑफर करता का?",
            contactFaq4_a: "उत्तर: प्रारंभिक सल्लामसलत आणि फॉलो-अप चर्चा फोन किंवा व्हिडिओ कॉलद्वारे केली जाऊ शकते. तथापि, CST सेशन स्वतः वैयक्तिकरित्या आयोजित करणे आवश्यक आहे, कारण त्यांना हँड्स-ऑन उपचारांची आवश्यकता असते.",
            contactFaq5_q: "प्रश्न: मी किती आगाऊ बुक केले पाहिजे?",
            contactFaq5_a: "उत्तर: आम्ही किमान ३-७ दिवस आगाऊ बुकिंग करण्याची शिफारस करतो, विशेषतः वीकेंड स्लॉटसाठी. सांगली आणि सातारा ठिकाणांसाठी, मासिक तारखा जाहीर होताच बुक करा, कारण स्लॉट पटकन भरतात.",
            contactFaq6_q: "प्रश्न: मला रद्द किंवा रीशेड्यूल करण्याची आवश्यकता असल्यास काय?",
            contactFaq6_a: "उत्तर: कृपया तपशीलवार अटींसाठी आमची रद्दीकरण आणि परतावा धोरण पहा. सामान्यतः, शक्य तितक्या लवकर आमच्याशी संपर्क साधा—तुम्ही जितक्या लवकर आम्हाला सूचित कराल, तितके आम्ही अधिक लवचिक असू शकतो. विशिष्ट वेळ आणि परतावा संरचनांसाठी आमचे धोरण पृष्ठ पहा.",
            contactFaq7_q: "प्रश्न: कुटुंबातील सदस्य माझ्यासोबत सेशनला उपस्थित राहू शकतात का?",
            contactFaq7_a: "उत्तर: बालरोग क्लायंटसाठी (१६ वर्षांखालील), पालक किंवा पालक उपस्थित असणे आवश्यक आहे. प्रौढ क्लायंटसाठी, आम्ही सामान्यतः चांगल्या उपचारात्मक फायद्यासाठी सेशन एक-एक करण्याची शिफारस करतो, परंतु विशेष परिस्थितींसाठी व्यवस्था केली जाऊ शकते.",
            contactH2_7: "तांत्रिक वेबसाइट समस्यांसाठी",
            contactTech_p1: "जर तुम्हाला आमच्या वेबसाइट, बुकिंग सिस्टम किंवा पेमेंट प्रक्रियेशी तांत्रिक अडचणी येत असतील:",
            contactTech_li1: "आम्हाला connect@cstwithnarayani.com वर \"Website Issue\" या विषयासह ईमेल करा",
            contactTech_li2: "समस्येचे तपशीलवार वर्णन करा (तुम्ही काय करण्याचा प्रयत्न करत होता, त्रुटी संदेश, इ.)",
            contactTech_li3: "तुमचा ब्राउझर प्रकार आणि डिव्हाइस माहिती समाविष्ट करा",
            contactTech_li4: "शक्य असल्यास स्क्रीनशॉट संलग्न करा",
            contactTech_p2: "आम्ही आमच्या तांत्रिक टीमसोबत काम करून समस्या त्वरित सोडवू आणि आवश्यक असल्यास पर्यायी मार्गांनी तुमच्या बुकिंगमध्ये मदत करू.",
            contactH2_8: "अभिप्राय आणि प्रशंसापत्रे",
            contactFeedback_p1: "आम्ही तुमच्या अभिप्रायाला महत्त्व देतो आणि तुमच्या आरोग्य प्रवासाबद्दल ऐकायला आवडेल. जर तुम्ही इच्छित असाल:",
            contactFeedback_li1: "<strong>तुमचा अनुभव सामायिक करा:</strong> आम्हाला तुमची कथा किंवा प्रशंसापत्र ईमेल करा",
            contactFeedback_li2: "<strong>अभिप्राय द्या:</strong> तुमच्या सूचनांसह आमच्या सेवा सुधारण्यास मदत करा",
            contactFeedback_li3: "<strong>पुनरावलोकन द्या:</strong> आम्ही आमच्या सोशल मीडिया प्लॅटफॉर्मवर पुनरावलोकनांचे कौतुक करतो",
            contactFeedback_p2: "सर्व प्रशंसापत्रे केवळ स्पष्ट लेखी संमतीने सामायिक केली जातात. तुमची गोपनीयता नेहमीच संरक्षित असते.",
            contactH2_9: "व्यावसायिक चौकशी",
            contactProf_h1: "आरोग्य व्यावसायिकांसाठी",
            contactProf_p1: "जर तुम्ही डॉक्टर, रुग्णालय, निरोगीपणा केंद्र किंवा आरोग्य व्यावसायिक असाल आणि यात स्वारस्य असेल:",
            contactProf_li1: "रुग्णांना CST उपचारांसाठी संदर्भित करणे",
            contactProf_li2: "सहयोग किंवा भागीदारी स्थापित करणे",
            contactProf_li3: "पारंपारिक औषधांसह CST एकत्रीकरणाबद्दल अधिक जाणून घेणे",
            contactProf_li4: "CST कार्यशाळा किंवा कॅम्प आयोजित करणे",
            contactProf_p2: "कृपया आम्हाला connect@cstwithnarayani.com वर \"Professional Inquiry\" या विषयासह ईमेल करा. आम्ही संभाव्य सहयोगावर चर्चा करण्यासाठी एक समर्पित सल्लामसलत शेड्यूल करू.",
            contactMedia_h1: "मीडिया आणि प्रेससाठी",
            contactMedia_p1: "मीडिया चौकशी, मुलाखत विनंत्या किंवा प्रेस रिलीजसाठी, कृपया आमच्याशी connect@cstwithnarayani.com वर \"Media Inquiry\" या विषयासह संपर्क साधा. कृपया तुमची अंतिम मुदत आणि प्रकाशन/प्लॅटफॉर्म माहिती समाविष्ट करा.",
            contactH2_10: "आपत्कालीन परिस्थिती",
            contactEmerg_strong: "महत्त्वाची सूचना:",
            contactEmerg_text: "क्रेनिओसॅक्रल थेरपी ही एक पूरक निरोगीपणा थेरपी आहे, आपत्कालीन वैद्यकीय सेवा नाही. जर तुम्ही वैद्यकीय आणीबाणीचा अनुभव घेत असाल, तर कृपया:",
            contactEmerg_li1: "तातडीने आपत्कालीन सेवांना कॉल करा (भारतात १०८ किंवा ११२ डायल करा)",
            contactEmerg_li2: "जवळच्या रुग्णालयाच्या आपत्कालीन विभागात जा",
            contactEmerg_li3: "तुमच्या प्राथमिक डॉक्टरांशी संपर्क साधा",
            contactEmerg_p2: "वैद्यकीय स्थिरीकरणानंतर CST तुमच्या पुनर्प्राप्तीस समर्थन देऊ शकते, परंतु ते तातडीच्या वैद्यकीय हस्तक्षेपासाठी पर्याय नाही.",
            contactH2_11: "गोपनीयता आणि गुप्तता",
            contactPrivacy_p1: "CSTwithNarayani सह सर्व संवाद कठोर गोपनीयतेने हाताळले जातात. तुमची वैयक्तिक आणि आरोग्य माहिती आमच्या गोपनीयता धोरणांतर्गत संरक्षित आहे. आम्ही:",
            contactPrivacy_li1: "तुमची संपर्क माहिती तृतीय पक्षांसह कधीही सामायिक करणार नाही",
            contactPrivacy_li2: "तुमची माहिती केवळ सेवा प्रदान करण्यासाठी आणि चौकशींना प्रतिसाद देण्यासाठी वापरू",
            contactPrivacy_li3: "सर्व संवादांचे सुरक्षित स्टोरेज राखू",
            contactPrivacy_li4: "तुमच्या संवाद प्राधान्यांचा आदर करू",
            contactPrivacy_p2: "संपूर्ण तपशिलांसाठी, कृपया आमचे <a href=\"privacy.html\" class=\"text-[#295870] font-bold hover:underline\">गोपनीयता धोरण</a> पुनरावलोकन करा.",
            contactH2_12: "कार्यालय माहिती",
            contactOffice_h3: "CSTwithNarayani",
            contactOffice_p1: "<strong>नोंदणीकृत थेरपिस्ट:</strong>  नारायणी म्हेत्रे",
            contactOffice_p2: "<strong>नोंदणी क्र:</strong> 1356",
            contactOffice_p3: "<strong>व्यावसायिक संलग्नता:</strong> इंटरनॅशनल असोसिएशन ऑफ हेल्थकेअर प्रॅक्टिशनर्स (IAHP)",
            contactOffice_p4: "<strong>विशेषीकरण:</strong> बालरोग आणि महिला आरोग्य CST",
            contactOffice_p5: "<strong>प्राथमिक ठिकाण:</strong> पुणे, महाराष्ट्र, भारत",
            contactOffice_p6: "<strong>वेबसाइट:</strong> <a href=\"https\" target=\"_blank\" class=\"text-[#295870] hover:underline\">https://cstwithnarayani.com</a>",
            contactFinal_h3: "आम्ही तुमच्याकडून ऐकण्यास उत्सुक आहोत",
            contactFinal_p: "तुम्ही आरोग्याच्या दिशेने पहिले पाऊल टाकत असाल किंवा तुमचा निरोगीपणाचा प्रवास सुरू ठेवत असाल, आम्ही तुम्हाला पाठिंबा देण्यासाठी येथे आहोत.",
            contactFinal_btn: "तुमचा आरोग्य प्रवास सुरू करा"
        }
    };

    const languageSwitcher = document.getElementById('language-switcher');
    const translatableElements = document.querySelectorAll('[data-key]');

    const updateContent = (lang) => {
        translatableElements.forEach(element => {
            const key = element.dataset.key;
            if (translations[lang] && translations[lang][key]) {
                element.innerHTML = translations[lang][key];
            }
        });
        document.documentElement.lang = lang;
        languageSwitcher.textContent = lang === 'en' ? 'मराठी' : 'English';
        localStorage.setItem('language', lang);
    };

    languageSwitcher.addEventListener('click', () => {
        const currentLang = document.documentElement.lang;
        const newLang = currentLang === 'en' ? 'mr' : 'en';
        updateContent(newLang);
    });

    // On initial load
    const savedLang = localStorage.getItem('language') || 'en';
    updateContent(savedLang);


    // --- Logic for Reused Header (from main.js) ---

    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Updated logic for mobile menu links to handle external page navigation
    document.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', (event) => {
            // Check if it's a link to the index.html page with a hash
            if (link.href.includes('index.html#')) {
                // It's an external link, let the browser handle it
                // We just want to close the menu
                setTimeout(() => {
                    if (!mobileMenu.classList.contains('hidden')) {
                        mobileMenu.classList.add('hidden');
                    }
                }, 300); // Small delay to ensure navigation isn't interrupted
            } else {
                // It's a same-page link (if any are added later)
                event.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                    setTimeout(() => {
                        if (!mobileMenu.classList.contains('hidden')) {
                            mobileMenu.classList.add('hidden');
                        }
                    }, 300);
                }
            }
        });
    });

    // This page doesn't have accordions or Swipers, so that logic is excluded.
});