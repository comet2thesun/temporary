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

            // --- Policy Page Specific Content ---
            policyTitle: "Cancellation & Refunds Policy",
            policyUpdated: "Last Updated: November 17, 2025",
            policyIntro: "At CSTwithNarayani, we are committed to providing exceptional Craniosacral Therapy services while maintaining fair and transparent policies for both our clients and therapist. This policy outlines the terms governing session bookings, cancellations, rescheduling, and refunds.",
            policyH2_1: "1. Booking Confirmation",
            policyS1_p1: "When you book a CST session through our website:",
            policyS1_li1: "Your booking is confirmed upon successful payment via Razorpay",
            policyS1_li2: "You will receive an email confirmation with session details including date, time, and location",
            policyS1_li3: "A reminder will be sent 24 hours before your scheduled session",
            policyS1_li4: "Ms. Narayani Mhetre conducts a maximum of 5 sessions per day based on availability",
            policyS1_box_strong: "Important:",
            policyS1_box_text: "Payment must be completed at the time of booking to secure your appointment slot.",
            policyH2_2: "2. Client-Initiated Cancellations",
            policyH3_2_1: "2.1 Cancellation Timeline & Refund Structure",
            policyT1_th1: "Cancellation Time",
            policyT1_th2: "Refund Amount",
            policyT1_th3: "Processing",
            policyT1_r1_td1: "More than 48 hours before session",
            policyT1_r1_td2: "90% refund (10% admin fee)",
            policyT1_r1_td3: "5-7 business days",
            policyT1_r2_td1: "24-48 hours before session",
            policyT1_r2_td2: "50% refund",
            policyT1_r2_td3: "5-7 business days",
            policyT1_r3_td1: "Less than 24 hours before session",
            policyT1_r3_td2: "No refund",
            policyT1_r3_td3: "N/A",
            policyT1_r4_td1: "No-show (did not attend)",
            policyT1_r4_td2: "No refund",
            policyT1_r4_td3: "N/A",
            policyH3_2_2: "2.2 How to Cancel",
            policyS2_2_p1: "To cancel your appointment:",
            policyS2_2_li1: "Contact us via email at <strong>connect@cstwithnarayani.com</strong>",
            policyS2_2_li2: "Send a WhatsApp message to <strong>+91 9529618315</strong>",
            policyS2_2_li3: "Include your booking reference number and registered name",
            policyS2_2_li4: "You will receive a cancellation confirmation within 24 hours",
            policyH2_3: "3. Client-Initiated Rescheduling",
            policyS3_p1: "We understand that circumstances change. Here are our rescheduling provisions:",
            policyH3_3_1: "3.1 Rescheduling Options",
            policyS3_1_li1: "<strong>More than 48 hours before:</strong> One free rescheduling allowed",
            policyS3_1_li2: "<strong>24-48 hours before:</strong> Rescheduling subject to ₹200 administrative fee",
            policyS3_1_li3: "<strong>Less than 24 hours before:</strong> Rescheduling not available; cancellation policy applies",
            policyH3_3_2: "3.2 Rescheduling Process",
            policyS3_2_li1: "Contact us using the methods listed in Section 2.2",
            policyS3_2_li2: "We will provide you with available alternative dates within the next 30 days",
            policyS3_2_li3: "Confirm your new preferred slot within 48 hours",
            policyS3_2_li4: "Receive updated booking confirmation",
            policyS3_box_strong: "Note:",
            policyS3_box_text: "Rescheduled sessions must be utilized within 30 days of the original booking date. After this period, the standard cancellation policy applies.",
            policyH2_4: "4. Therapist-Initiated Cancellations",
            policyS4_p1: "In rare circumstances, Ms. Narayani Mhetre may need to cancel a session due to illness, emergency, or unforeseen circumstances.",
            policyH3_4_1: "4.1 First Cancellation by Therapist",
            policyS4_1_li1: "You will be notified at least 24 hours in advance (whenever possible)",
            policyS4_1_li2: "You will be offered priority rescheduling to the earliest available slot",
            policyS4_1_li3: "Alternative dates within the next 15 days will be provided",
            policyS4_1_li4: "No cancellation fee will be charged to you",
            policyS4_1_li5: "Your original payment remains valid for the rescheduled session",
            policyH3_4_2: "4.2 Second Cancellation by Therapist",
            policyS4_2_p1: "If Ms. Narayani Mhetre needs to cancel your rescheduled appointment:",
            policyS4_2_li1: "<strong>Full 100% refund will be automatically processed</strong>",
            policyS4_2_li2: "Refund will be initiated within 24 hours of cancellation",
            policyS4_2_li3: "Amount will be credited to your original payment method within 5-7 business days",
            policyS4_2_li4: "You may alternatively choose to receive a gift voucher for 110% of the original payment value, valid for 90 days",
            policyS4_box_strong: "Client Protection:",
            policyS4_box_text: "We value your time and commitment. In case of repeated cancellations by the therapist, you are guaranteed a full refund with no questions asked.",
            policyH2_5: "5. Refund Processing",
            policyH3_5_1: "5.1 Refund Method",
            policyS5_1_li1: "All refunds are processed to the original payment method used during booking",
            policyS5_1_li2: "Razorpay gateway fees are non-refundable as per payment gateway policy",
            policyS5_1_li3: "Refunds appear as \"CSTwithNarayani Refund\" on your statement",
            policyH3_5_2: "5.2 Refund Timeline",
            policyT2_th1: "Payment Method",
            policyT2_th2: "Processing Time",
            policyT2_r1_td1: "Credit/Debit Card",
            policyT2_r1_td2: "5-7 business days",
            policyT2_r2_td1: "Net Banking",
            policyT2_r2_td2: "5-7 business days",
            policyT2_r3_td1: "UPI",
            policyT2_r3_td2: "3-5 business days",
            policyT2_r4_td1: "Wallet (Paytm, etc.)",
            policyT2_r4_td2: "3-5 business days",
            policyH3_5_3: "5.3 Refund Status",
            policyS5_3_p1: "To check your refund status:",
            policyS5_3_li1: "Email us at connect@cstwithnarayani.com with your booking reference",
            policyS5_3_li2: "Check your email for refund initiation confirmation",
            policyS5_3_li3: "Contact your bank if funds are not received within the stated timeline",
            policyH2_6: "6. Emergency & Medical Situations",
            policyS6_p1: "We understand that genuine emergencies occur. In case of medical emergencies or serious illness:",
            policyS6_li1: "Contact us immediately at +91 9529618315",
            policyS6_li2: "Provide brief documentation (medical certificate, hospital admission proof, etc.)",
            policyS6_li3: "We will work with you to reschedule at no additional cost, regardless of the timeframe",
            policyS6_li4: "Alternatively, a 90% refund will be processed upon request",
            policyS6_box_strong: "Compassionate Policy:",
            policyS6_box_text: "CSTwithNarayani recognizes genuine hardship situations and will work with clients on a case-by-case basis.",
            policyH2_7: "7. Special Circumstances",
            policyH3_7_1: "7.1 Natural Disasters & Pandemics",
            policyS7_1_p1: "In case of natural disasters, government-imposed lockdowns, or pandemic-related restrictions:",
            policyS7_1_li1: "All affected bookings will be eligible for full refund or rescheduling",
            policyS7_1_li2: "Clients will be contacted proactively",
            policyS7_1_li3: "Extended rescheduling windows (up to 90 days) will be offered",
            policyH3_7_2: "7.2 Location Unavailability",
            policyS7_2_p1: "If the scheduled location (Pune, Sangli, or Satara) becomes unavailable:",
            policyS7_2_li1: "Full refund will be offered",
            policyS7_2_li2: "Alternative location options will be provided where possible",
            policyS7_2_li3: "Home visit arrangements may be discussed (subject to additional charges)",
            policyH2_8: "8. Package Bookings & Multiple Sessions",
            policyS8_p1: "For clients booking multiple sessions:",
            policyS8_li1: "Cancellation policy applies to each individual session",
            policyS8_li2: "Unused sessions can be rescheduled within 90 days of original first session date",
            policyS8_li3: "Partial refunds calculated based on sessions remaining and cancellation timeline",
            policyS8_li4: "Package discounts will not be reversed for partial cancellations",
            policyH2_9: "9. Gift Vouchers & Promotional Bookings",
            policyS9_li1: "Sessions booked using gift vouchers follow the same cancellation policy",
            policyS9_li2: "Refunds for voucher bookings will be issued as new vouchers, not cash",
            policyS9_li3: "Promotional or discounted sessions are non-refundable but can be rescheduled once",
            policyS9_li4: "Gift vouchers are valid for 6 months from date of issue",
            policyH2_10: "10. Client Responsibilities",
            policyS10_p1: "To ensure smooth service delivery, clients are expected to:",
            policyS10_li1: "Arrive 10 minutes before the scheduled session time",
            policyS10_li2: "Provide accurate contact information during booking",
            policyS10_li3: "Inform us of any health changes or concerns before the session",
            policyS10_li4: "Complete the treatment information form truthfully and thoroughly",
            policyS10_li5: "Respond to confirmation messages within 24 hours",
            policyH2_11: "11. Non-Refundable Circumstances",
            policyS11_p1: "Refunds will NOT be provided in the following situations:",
            policyS11_li1: "Client dissatisfaction with therapy outcomes (CST results vary by individual)",
            policyS11_li2: "Client's discomfort with the gentle touch therapy method (please research CST before booking)",
            policyS11_li3: "Late arrival resulting in shortened session time (no-show policy applies if more than 15 minutes late)",
            policyS11_li4: "Client's inability to complete the treatment information form",
            policyS11_li5: "Changes in client's personal schedule post-booking (standard cancellation policy applies)",
            policyH2_12: "12. Dispute Resolution",
            policyS12_p1: "If you disagree with a cancellation or refund decision:",
            policyS12_li1: "Email detailed concerns to connect@cstwithnarayani.com",
            policyS12_li2: "You will receive acknowledgment within 24 hours",
            policyS12_li3: "A resolution will be provided within 5 business days",
            policyS12_li4: "If still unresolved, you may escalate to Ms. Narayani Mhetre directly",
            policyS12_li5: "All decisions by CSTwithNarayani will be final",
            policyH2_13: "13. Policy Updates",
            policyS13_p1: "This policy may be updated periodically to reflect changes in service delivery or legal requirements:",
            policyS13_li1: "Clients will be notified of significant changes via email",
            policyS13_li2: "The \"Last Updated\" date at the top of this policy reflects the most recent revision",
            policyS13_li3: "Continued use of our services constitutes acceptance of policy updates",
            policyS13_li4: "Bookings made before policy changes will honor the original terms",
            policyH2_15: "14. Acknowledgment",
            policyS15_p1: "By booking a session with CSTwithNarayani, you acknowledge that:",
            policyS15_li1: "You have read and understood this Cancellation & Refunds Policy",
            policyS15_li2: "You agree to abide by the terms outlined herein",
            policyS15_li3: "You understand that Craniosacral Therapy is a complementary therapy and not a substitute for medical treatment",
            policyS15_li4: "You accept responsibility for providing accurate information during booking and in treatment forms",
            policyS15_box_strong: "Thank you for choosing CSTwithNarayani.",
            policyS15_box_text: "We are committed to your healing journey and appreciate your understanding of these policies that help us maintain high-quality, reliable service for all our clients."

        },
        mr: {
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

            // --- Policy Page Specific Content (Marathi Placeholders) ---
            // (Note: You will need to replace these with actual Marathi translations)
            policyTitle: "रद्दीकरण आणि परतावा धोरण",
            policyUpdated: "शेवटचे अपडेट: नोव्हेंबर १७, २०२५",
            policyIntro: "CSTwithNarayani येथे, आम्ही आमच्या क्लायंट आणि थेरपिस्ट दोघांसाठी योग्य आणि पारदर्शक धोरणे राखून अपवादात्मक क्रॅनिओसॅक्रल थेरपी सेवा प्रदान करण्यासाठी वचनबद्ध आहोत. हे धोरण सेशन बुकिंग, रद्दीकरण, रीशेड्यूलिंग आणि परतावा नियंत्रित करणाऱ्या अटींची रूपरेषा देते.",
            policyH2_1: "१. बुकिंग कन्फर्मेशन",
            policyS1_p1: "जेव्हा तुम्ही आमच्या वेबसाइटद्वारे सीएसटी सेशन बुक करता:",
            policyS1_li1: "Razorpay द्वारे यशस्वी पेमेंट झाल्यावर तुमचे बुकिंग कन्फर्म होते",
            policyS1_li2: "तुम्हाला तारीख, वेळ आणि ठिकाणासह सेशन तपशीलांसह एक ईमेल कन्फर्मेशन मिळेल",
            policyS1_li3: "तुमच्या शेड्यूल्ड सेशनच्या २४ तास आधी एक रिमाइंडर पाठवला जाईल",
            policyS1_li4: "कु. नारायणी म्हेत्रे उपलब्धतेनुसार दररोज जास्तीत जास्त ५ सेशन घेतात",
            policyS1_box_strong: "महत्वाचे:",
            policyS1_box_text: "तुमचा अपॉइंटमेंट स्लॉट सुरक्षित करण्यासाठी बुकिंगच्या वेळी पेमेंट पूर्ण करणे आवश्यक आहे.",
            policyH2_2: "२. क्लायंट-इनिशिएटेड रद्दीकरण",
            policyH3_2_1: "२.१ रद्दीकरण टाइमलाइन आणि परतावा संरचना",
            policyT1_th1: "रद्द करण्याची वेळ",
            policyT1_th2: "परतावा रक्कम",
            policyT1_th3: "प्रोसेसिंग",
            policyT1_r1_td1: "सेशनच्या ४८ तासांपेक्षा जास्त आधी",
            policyT1_r1_td2: "९०% परतावा (१०% प्रशासकीय शुल्क)",
            policyT1_r1_td3: "५-७ व्यावसायिक दिवस",
            policyT1_r2_td1: "सेशनच्या २४-४८ तास आधी",
            policyT1_r2_td2: "५०% परतावा",
            policyT1_r2_td3: "५-७ व्यावसायिक दिवस",
            policyT1_r3_td1: "सेशनच्या २४ तासांपेक्षा कमी आधी",
            policyT1_r3_td2: "परतावा नाही",
            policyT1_r3_td3: "लागू नाही",
            policyT1_r4_td1: "नो-शो (उपस्थित न राहिल्यास)",
            policyT1_r4_td2: "परतावा नाही",
            policyT1_r4_td3: "लागू नाही",
            policyH3_2_2: "२.२ रद्द कसे करावे",
            policyS2_2_p1: "तुमची अपॉइंटमेंट रद्द करण्यासाठी:",
            policyS2_2_li1: "आम्हाला <strong>connect@cstwithnarayani.com</strong> वर ईमेल करा",
            policyS2_2_li2: "<strong>+91 9529618315</strong> वर WhatsApp मेसेज पाठवा",
            policyS2_2_li3: "तुमचा बुकिंग रेफरन्स नंबर आणि नोंदणीकृत नाव समाविष्ट करा",
            policyS2_2_li4: "तुम्हाला २४ तासांच्या आत रद्दीकरणाची पुष्टी मिळेल",
            policyH2_3: "३. क्लायंट-इनिशिएटेड रीशेड्यूलिंग",
            policyS3_p1: "आम्ही समजतो की परिस्थितीत बदल होतो. आमच्या रीशेड्यूलिंग तरतुदी येथे आहेत:",
            policyH3_3_1: "३.१ रीशेड्यूलिंग पर्याय",
            policyS3_1_li1: "<strong>४८ तासांपेक्षा जास्त आधी:</strong> एक विनामूल्य रीशेड्यूलिंग DALLOWED",
            policyS3_1_li2: "<strong>२४-४८ तास आधी:</strong> ₹२०० प्रशासकीय शुल्काच्या अधीन राहून रीशेड्यूलिंग",
            policyS3_1_li3: "<strong>२४ तासांपेक्षा कमी आधी:</strong> रीशेड्यूलिंग उपलब्ध नाही; रद्दीकरण धोरण लागू होते",
            policyH3_3_2: "३.२ रीशेड्यूलिंग प्रक्रिया",
            policyS3_2_li1: "कलम २.२ मध्ये सूचीबद्ध पद्धती वापरून आमच्याशी संपर्क साधा",
            policyS3_2_li2: "आम्ही तुम्हाला पुढील ३० दिवसांच्या आत उपलब्ध पर्यायी तारखा देऊ",
            policyS3_2_li3: "४८ तासांच्या आत तुमचा नवीन पसंतीचा स्लॉट कन्फर्म करा",
            policyS3_2_li4: "अपडेट केलेले बुकिंग कन्फर्मेशन मिळवा",
            policyS3_box_strong: "टीप:",
            policyS3_box_text: "रीशेड्यूल केलेले सेशन मूळ बुकिंग तारखेपासून ३० दिवसांच्या आत वापरणे आवश्यक आहे. या कालावधीनंतर, मानक रद्दीकरण धोरण लागू होते.",
            policyH2_4: "४. थेरपिस्ट-इनिशिएटेड रद्दीकरण",
            policyS4_p1: "क्वचित प्रसंगी, कु. नारायणी म्हेत्रे यांना आजारपण, आणीबाणी किंवा अनपेक्षित परिस्थितीमुळे सेशन रद्द करावे लागू शकते.",
            policyH3_4_1: "४.१ थेरपिस्टद्वारे पहिले रद्दीकरण",
            policyS4_1_li1: "तुम्हाला किमान २४ तास आधी सूचित केले जाईल (जेव्हा शक्य असेल)",
            policyS4_1_li2: "तुम्हाला लवकरात लवकर उपलब्ध स्लॉटसाठी प्राधान्य रीशेड्यूलिंग ऑफर केले जाईल",
            policyS4_1_li3: "पुढील १५ दिवसांच्या आत पर्यायी तारखा प्रदान केल्या जातील",
            policyS4_1_li4: "तुमच्याकडून कोणतेही रद्दीकरण शुल्क आकारले जाणार नाही",
            policyS4_1_li5: "तुमचे मूळ पेमेंट रीशेड्यूल केलेल्या सेशनसाठी वैध राहील",
            policyH3_4_2: "४.२ थेरपिस्टद्वारे दुसरे रद्दीकरण",
            policyS4_2_p1: "जर कु. नारायणी म्हेत्रे यांना तुमची रीशेड्यूल केलेली अपॉइंटमेंट रद्द करण्याची आवश्यकता भासल्यास:",
            policyS4_2_li1: "<strong>पूर्ण १००% परतावा आपोआप प्रक्रिया केला जाईल</strong>",
            policyS4_2_li2: "रद्दीकरणाच्या २४ तासांच्या आत परतावा सुरू केला जाईल",
            policyS4_2_li3: "रक्कम ५-७ व्यावसायिक दिवसांच्या आत तुमच्या मूळ पेमेंट पद्धतीमध्ये जमा केली जाईल",
            policyS4_2_li4: "तुम्ही वैकल्पिकरित्या मूळ पेमेंट मूल्याच्या ११०% चे गिफ्ट व्हाउचर निवडू शकता, जे ९० दिवसांसाठी वैध असेल",
            policyS4_box_strong: "क्लायंट संरक्षण:",
            policyS4_box_text: "आम्ही तुमच्या वेळेची आणि वचनबद्धतेची कदर करतो. थेरपिस्टकडून वारंवार रद्दीकरण झाल्यास, तुम्हाला कोणत्याही प्रश्नाशिवाय पूर्ण परताव्याची हमी दिली जाते.",
            policyH2_5: "५. परतावा प्रक्रिया",
            policyH3_5_1: "५.१ परतावा पद्धत",
            policyS5_1_li1: "सर्व परतावे बुकिंग दरम्यान वापरलेल्या मूळ पेमेंट पद्धतीवर प्रक्रिया केले जातात",
            policyS5_1_li2: "पेमेंट गेटवे धोरणानुसार Razorpay गेटवे शुल्क परत न करण्यायोग्य आहे",
            policyS5_1_li3: "परतावा तुमच्या स्टेटमेंटवर \"CSTwithNarayani Refund\" म्हणून दिसेल",
            policyH3_5_2: "५.२ परतावा टाइमलाइन",
            policyT2_th1: "पेमेंट पद्धत",
            policyT2_th2: "प्रोसेसिंग वेळ",
            policyT2_r1_td1: "क्रेडिट/डेबिट कार्ड",
            policyT2_r1_td2: "५-७ व्यावसायिक दिवस",
            policyT2_r2_td1: "नेट बँकिंग",
            policyT2_r2_td2: "५-७ व्यावसायिक दिवस",
            policyT2_r3_td1: "UPI",
            policyT2_r3_td2: "३-५ व्यावसायिक दिवस",
            policyT2_r4_td1: "वॉलेट (Paytm, इ.)",
            policyT2_r4_td2: "३-५ व्यावसायिक दिवस",
            policyH3_5_3: "५.३ परतावा स्थिती",
            policyS5_3_p1: "तुमची परतावा स्थिती तपासण्यासाठी:",
            policyS5_3_li1: "तुमचा बुकिंग रेफरन्ससह connect@cstwithnarayani.com वर आम्हाला ईमेल करा",
            policyS5_3_li2: "परतावा सुरू केल्याच्या कन्फर्मेशनसाठी तुमचा ईमेल तपासा",
            policyS5_3_li3: "सांगितलेल्या टाइमलाइनमध्ये पैसे न मिळाल्यास तुमच्या बँकेशी संपर्क साधा",
            policyH2_6: "६. आपत्कालीन आणि वैद्यकीय परिस्थिती",
            policyS6_p1: "आम्ही समजतो की खरी आणीबाणी उद्भवते. वैद्यकीय आणीबाणी किंवा गंभीर आजारपणात:",
            policyS6_li1: "+91 9529618315 वर ताबडतोब आमच्याशी संपर्क साधा",
            policyS6_li2: "संक्षिप्त कागदपत्रे प्रदान करा (वैद्यकीय प्रमाणपत्र, हॉस्पिटल प्रवेशाचा पुरावा इ.)",
            policyS6_li3: "आम्ही तुमच्यासोबत कोणत्याही अतिरिक्त शुल्काशिवाय, टाइमफ्रेमची पर्वा न करता रीशेड्यूल करण्यासाठी काम करू",
            policyS6_li4: "वैकल्पिकरित्या, विनंतीनुसार ९०% परतावा प्रक्रिया केला जाईल",
            policyS6_box_strong: "दयाळू धोरण:",
            policyS6_box_text: "CSTwithNarayani खऱ्या कठीण परिस्थिती ओळखते आणि केस-बाय-केस आधारावर क्लायंटसोबत काम करेल.",
            policyH2_7: "७. विशेष परिस्थिती",
            policyH3_7_1: "७.१ नैसर्गिक आपत्ती आणि महामारी",
            policyS7_1_p1: "नैसर्गिक आपत्ती, सरकारने लादलेले लॉकडाऊन, किंवा महामारी-संबंधित निर्बंधांच्या बाबतीत:",
            policyS7_1_li1: "सर्व प्रभावित बुकिंग पूर्ण परतावा किंवा रीशेड्यूलिंगसाठी पात्र असतील",
            policyS7_1_li2: "क्लायंटशी सक्रियपणे संपर्क साधला जाईल",
            policyS7_1_li3: "वाढीव रीशेड्यूलिंग विंडो (९० दिवसांपर्यंत) ऑफर केल्या जातील",
            policyH3_7_2: "७.२ स्थान अनुपलब्धता",
            policyS7_2_p1: "शेड्यूल केलेले स्थान (पुणे, सांगली, किंवा सातारा) अनुपलब्ध झाल्यास:",
            policyS7_2_li1: "पूर्ण परतावा दिला जाईल",
            policyS7_2_li2: "शक्य असल्यास पर्यायी स्थान पर्याय प्रदान केले जातील",
            policyS7_2_li3: "घरी भेटीच्या व्यवस्थेवर चर्चा केली जाऊ शकते (अतिरिक्त शुल्काच्या अधीन)",
            policyH2_8: "८. पॅकेज बुकिंग आणि एकाधिक सेशन",
            policyS8_p1: "एकाधिक सेशन बुक करणाऱ्या क्लायंटसाठी:",
            policyS8_li1: "रद्दीकरण धोरण प्रत्येक वैयक्तिक सेशनला लागू होते",
            policyS8_li2: "न वापरलेले सेशन मूळ पहिल्या सेशनच्या तारखेपासून ९० दिवसांच्या आत रीशेड्यूल केले जाऊ शकतात",
            policyS8_li3: "उर्वरित सेशन आणि रद्दीकरण टाइमलाइनवर आधारित आंशिक परतावा मोजला जाईल",
            policyS8_li4: "आंशिक रद्दीकरणासाठी पॅकेज सवलत उलटवली जाणार नाही",
            policyH2_9: "९. गिफ्ट व्हाउचर आणि प्रमोशनल बुकिंग",
            policyS9_li1: "गिफ्ट व्हाउचर वापरून बुक केलेले सेशन समान रद्दीकरण धोरणाचे पालन करतात",
            policyS9_li2: "व्हाउचर बुकिंगसाठी परतावा नवीन व्हाउचर म्हणून जारी केला जाईल, रोख नाही",
            policyS9_li3: "प्रमोशनल किंवा सवलतीचे सेशन परत न करण्यायोग्य आहेत परंतु एकदा रीशेड्यूल केले जाऊ शकतात",
            policyS9_li4: "गिफ्ट व्हाउचर जारी केल्याच्या तारखेपासून ६ महिन्यांसाठी वैध आहेत",
            policyH2_10: "१०. क्लायंट जबाबदाऱ्या",
            policyS10_p1: "सुरळीत सेवा वितरण सुनिश्चित करण्यासाठी, क्लायंटकडून अपेक्षा केली जाते:",
            policyS10_li1: "शेड्यूल केलेल्या सेशनच्या १० मिनिटे आधी पोहोचा",
            policyS10_li2: "बुकिंग दरम्यान अचूक संपर्क माहिती प्रदान करा",
            policyS10_li3: "सेशनपूर्वी कोणत्याही आरोग्य बदलांविषयी किंवा चिंतांविषयी आम्हाला कळवा",
            policyS10_li4: "उपचार माहिती फॉर्म सत्यतेने आणि पूर्णपणे भरा",
            policyS10_li5: "कन्फर्मेशन मेसेजला २४ तासांच्या आत प्रतिसाद द्या",
            policyH2_11: "११. परत न करण्यायोग्य परिस्थिती",
            policyS11_p1: "खालील परिस्थितीत परतावा दिला जाणार नाही:",
            policyS11_li1: "थेरपीच्या परिणामांबद्दल क्लायंटचे असमाधान (CST परिणाम व्यक्तीनुसार बदलतात)",
            policyS11_li2: "क्लायंटची सौम्य स्पर्श थेरपी पद्धतीसह अस्वस्थता (कृपया बुकिंग करण्यापूर्वी CST वर संशोधन करा)",
            policyS11_li3: "उशीरा पोहोचल्यामुळे सेशनचा वेळ कमी होणे (१५ मिनिटांपेक्षा जास्त उशीर झाल्यास नो-शो धोरण लागू होते)",
            policyS11_li4: "क्लायंटची उपचार माहिती फॉर्म पूर्ण करण्यास असमर्थता",
            policyS11_li5: "बुकिंगनंतर क्लायंटच्या वैयक्तिक शेड्यूलमध्ये बदल (मानक रद्दीकरण धोरण लागू होते)",
            policyH2_12: "१२. विवाद निराकरण",
            policyS12_p1: "जर तुम्ही रद्दीकरण किंवा परतावा निर्णयाशी असहमत असाल:",
            policyS12_li1: "connect@cstwithnarayani.com वर तपशीलवार चिंता ईमेल करा",
            policyS12_li2: "तुम्हाला २४ तासांच्या आत पोचपावती मिळेल",
            policyS12_li3: "५ व्यावसायिक दिवसांच्या आत निराकरण प्रदान केले जाईल",
            policyS12_li4: "तरीही निराकरण न झाल्यास, तुम्ही थेट कु. नारायणी म्हेत्रे यांच्याकडे तक्रार करू शकता",
            policyS12_li5: "CSTwithNarayani चे सर्व निर्णय अंतिम असतील",
            policyH2_13: "१३. धोरण अद्यतने",
            policyS13_p1: "सेवा वितरणातील बदल किंवा कायदेशीर आवश्यकता प्रतिबिंबित करण्यासाठी हे धोरण वेळोवेळी अद्यतनित केले जाऊ शकते:",
            policyS13_li1: "महत्वाच्या बदलांविषयी क्लायंटना ईमेलद्वारे सूचित केले जाईल",
            policyS13_li2: "या धोरणाच्या शीर्षस्थानी \"शेवटचे अपडेट\" तारीख सर्वात अलीकडील पुनरावृत्ती प्रतिबिंबित करते",
            policyS13_li3: "आमच्या सेवांचा सतत वापर धोरण अद्यतनांची स्वीकृती दर्शवतो",
            policyS13_li4: "धोरण बदलण्यापूर्वी केलेले बुकिंग मूळ अटींचा सन्मान करतील",
            policyH2_15: "१४. पोचपावती",
            policyS15_p1: "CSTwithNarayani सह सेशन बुक करून, तुम्ही पोचपावती देता की:",
            policyS15_li1: "तुम्ही हे रद्दीकरण आणि परतावा धोरण वाचले आणि समजले आहे",
            policyS15_li2: "तुम्ही येथे नमूद केलेल्या अटींचे पालन करण्यास सहमत आहात",
            policyS15_li3: "तुम्ही समजता की क्रॅनिओसॅक्रल थेरपी एक पूरक थेरपी आहे आणि वैद्यकीय उपचारांसाठी पर्याय नाही",
            policyS15_li4: "बुकिंग दरम्यान आणि उपचार फॉर्ममध्ये अचूक माहिती प्रदान करण्याची जबाबदारी तुम्ही स्वीकारता",
            policyS15_box_strong: "CSTwithNarayani निवडल्याबद्दल धन्यवाद.",
            policyS15_box_text: "आम्ही तुमच्या आरोग्याच्या प्रवासासाठी वचनबद्ध आहोत आणि आमच्या सर्व क्लायंटसाठी उच्च-गुणवत्तेची, विश्वसनीय सेवा राखण्यात मदत करणाऱ्या या धोरणांबद्दल तुमची समजल्याबद्दल धन्यवाद."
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