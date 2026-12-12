    document.addEventListener('DOMContentLoaded', function () {
        // --- TRANSLATION LOGIC ---

		const translations = {
			en: {
				// Navigation
				navSpecialities: "Specialities",
				navTherapy: "The Therapy",
				navAbout: "About Me",
				navImpact: "Our Impact",
				navContact: "Contact",
				navSpecialitiesMobile: "Specialities",
				navTherapyMobile: "The Therapy",
				navAboutMobile: "About Me",
				navImpactMobile: "Our Impact",
				navContactMobile: "Contact",
				// Hero Section
				heroTitle: "Cranio Sacral Therapy",
				heroSubtitle: "It's a <strong>scientific</strong> and <strong>medicine-free</strong>, <strong>100-year old</strong>, non-invasive therapy.<br>Crafted by <strong>Dr. William Garner Sutherland</strong>, CST guides your body towards its own balance and restoration.",
				heroCta: "Set Up an Appointment",
				// Benefits Section
				benefitsTitle: "Our Specialities",
				benefitsSubtitle: "While each person’s experience is unique, these are some of the most common concerns where clients have seen positive changes with Craniosacral Therapy.",
				cat1Title: "Musculoskeletal & Systemic",
				cat1li1: "Arthritis", cat1li2: "Sciatica", cat1li3: "Back pain", cat1li4: "Body pain (or stiffness)", cat1li5: "Carpal Tunnel", cat1li6: "Injuries or joint pains", cat1li7: "Fibromyalgia", cat1li8: "Indigestion / IBS",
				cat2Title: "Nervous System & Head Related",
				cat2li1: "Ear related (Tinnitus)", cat2li2: "Headache / Migraine", cat2li3: "Neck or Shoulder pain", cat2li4: "Sinus discomfort", cat2li5: "TMJ discomfort", cat2li6: "Hyperactivity relief", cat2li7: "Insomnia (Poor sleep)", cat2li8: "Anxiety and Tension",
				cat3Title: "Emotional & Hormonal Wellbeing",
				cat3li1: "Birth related trauma", cat3li2: "Hormonal issues", cat3li3: "Menstrual discomfort", cat3li4: "PCOD & PCOS pain", cat3li5: "Depression", cat3li6: "Emotional Trauma", cat3li7: "Fatigue", cat3li8: "Panic attacks (fits)",
				// Stories Section
				storiesTitle: "Success Stories",
				storiesSubtitle: "Real stories from people who could find relief and restoration.",
				storiesDisclaimer: "DISCLAIMER: All testimonials are shared with explicit consent of the past clients. The use of testimonials by therapists is regulated by both governmental & professional boards; we adhere strictly to all ethical guidelines.",
				t1Quote1: `"I suffered form chronic migraines for years and had given up hope. But after just two CST sessions, my headache vanished. I have NOT had a headache since!"`,
				t1Name1: "- Amol K.",
				t1Quote2: `"I was in so much pain from sciatica that I couldn't even walk. But after three CST sessions, I felt a significant difference. My pain has totally reduced since then."`,
				t1Name2: "- Vidheya L.",
				t2Quote1: `"I was in a bad place, couldn't sleep properly, and had to take pills for anxiety and depression. I only had two CST sessions, but they helped so much. I slept like a baby."`,
				t2Name1: "- Samarth C.",
				t2Quote2: `"I had arthritis, and I took a CST session for the constant pain & discomfort. After her session, I could feel 80% of my pain got cured. Thankyou Narayani!"`,
				t2Name2: "- Pooja D.",
				t3Quote1: `"On four separate occasions, I had taken CST from Narayani for (1) longstanding sharp-shooting pain in my spine, (2) chronic pain in my wrist and thumb, (3) acute knee pain and (4) even a tooth injury. In every single case, by the time her session finished, my pain would be gone. My hand today feels good as new. My spine hasn't hurt in years. It is literally dream-like. Hands down, Narayani is the best when it comes to CST!"`,
				t3Name1: "- Jayant N.",
				storiesCta: "Client Success Gallery",
				// About Section
				aboutName: "Ms. Narayani Mhetre",
				aboutTitle: "Meet Your Therapist",
				aboutIntro: "My journey into craniosacral therapy began not as a career choice, but as a <strong>quest for health</strong>. This path has taught me the profound power of deep listening—to the body, the heart, and the stories they hold. I now wish to create a safe, compassionate space where you feel seen, heard, and empowered on your own journey to wellness.",
				aboutCredTitle: "Credentials & Experience",
				aboutCred1: "Registered Advanced CST Therapist and CST Trainer-in-training",
				aboutCred2: "Specialization in Pain Relief and Women's Health",
				aboutCred3: "Former Executive Member, Pacific Association of Craniosacral Therapy (2023-2025)",
				aboutCred4: "Over <strong>5 years</strong> of hands-on CST experience, with <em>1200+ successful treatments</em>",
				aboutCred5: "Continuous learning and advanced training in CST techniques (Fascia)",
				aboutCred6: "Trauma-Informed Practice with over 1200+ successful treatments",
				aboutQuote: `"Instead of waiting for the disease to go away, I believe in getting back to the health."`,
				// Impact Section
				impactTitle: "Our Commitment",
				impactSubtitle: "We strive to bring the highest quality CST treatments to help our clients rediscover their health in full.",
				impactStat1: "Repeat Client Rate",
				impactStat2Title: "Clients Served in 5 Years",
				impactStat2Desc: "With the love and support from all- CST centers and tie-ups have been setup in multiple cities across Maharashtra like <strong>Pune</strong>, <strong>Satara</strong> & <strong>Sangli</strong>. Including <strong><em>11+</strong> CST camps</em> that have been successfully conducted. <strong>Home CST Visits</strong> are also provided on case basis.",
				impactCta: "Learn About Our Locations",
				// Demystify Section
				demystifyTitle: "Demystifying Craniosacral Therapy",
				demystifySubtitle: "Understand the gentle path to recovery. Craniosacral Therapy is a light-touch approach that can create profound improvements in your life by releasing deep tensions within the body.",
				acc1Title: "About Craniosacral Therapy",
				acc1Content: "Craniosacral Therapy enhances the body's <strong>innate ability to repair</strong> by benefiting organs, tissues, fasciae and body's numerous systems like the musculoskeletal, nervous, cardio-vascular, immune system etc. It helps to release deep-seated stress, injury, and trauma. It is <em>safe and effective</em> for people of all ages, from newborns to the elderly.",
				acc2Title: "History of CST",
				acc2imgcaption: "Dr. William Garner Sutherland",
				acc2Content: "Craniosacral Therapy was developed by <strong>Dr. William Garner Sutherland</strong>, a pioneering physician who, in the early 1900s, discovered that the bones of the skull were designed for subtle movement. His extensive research and dedication led to the creation of this gentle, hands-on technique, which he used to help the body restore its natural balance and rejuvenation abilities. His work laid the foundation for modern CST, a <em>non-invasive therapy</em> that has been helping clients for over a century.",
				acc3Title: "What to Expect During a Session",
				acc3Content: "You remain fully clothed and relax on a comfortable, cushion-padded table. Using a <strong>gentle touch</strong>, the therapist evaluates and listens to the body for tension patterns and gently corrects them. A typical session lasts from 45 to 60 minutes and takes place in a quiet, clean, private & safe setting.",
				acc4Title: "Key Benefits",
				acc4Content: "<li>Reduction in <strong>chronic pain</strong> and stress</li><li>Improved sleep quality and better digestion</li><li>Relief from migraine-like headaches</li><li>Helps with body pain and arthritis</li><li>Greater sense of <em>calm</em> and well-being</li>",
				// Contact Section
				contactTitle: "Health is Possible.",
				contactVideoText: "Watch a short video about the therapy:",
				contactConsultText: "We can schedule a gentle consultation to discuss if CST can be of use to you for your specific case and discuss treatment plan.",
				contactCta: "Schedule An Appointment with Narayani",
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
						// Blog Section
				blogTitle: "Our Latest Insights",
				blog1Title: "The Quiet Conversations of the Body",
				blog1Desc: "Learn how our bodies gets stuck due to stress, and how stillness can help alleviate us from it.",
				blog2Title: "Coming Home to Your Breath",
				blog2Desc: "Many of us live with subtle anxiety, unaware that our breath has power to free us from stress.",
				blog3Title: "The Circle of Wellness: Breath, Touch & Sound",
				blog3Desc: "Read how touch, breath & sound help your body, emotions, and improve overall health.",
				blogReadMore: "Read More &rarr;",
				blogCta: "Read Our Blogs"
			},
			mr: {
				// Navigation
				navSpecialities: "आमची वैशिष्ट्ये",
				navTherapy: "थेरपीविषयी माहिती",
				navAbout: "माझी ओळख",
				navImpact: "थेरपी प्रभाव",
				navContact: "संपर्क",
				navSpecialitiesMobile: "आमची वैशिष्ट्ये",
				navTherapyMobile: "थेरपीविषयी माहिती",
				navAboutMobile: "माझी ओळख",
				navImpactMobile: "थेरपी प्रभाव",
				navContactMobile: "संपर्क",
				// Hero Section
				heroTitle: "क्रेनिओसॅक्रल थेरपी",
				heroSubtitle: "ही एक <strong>वैज्ञानिक</strong> आणि <strong>औषध-मुक्त</strong>, <strong>१०० वर्षे जुनी</strong>, विना-शस्त्रक्रिया (non-invasive) थेरपी आहे.<br><strong>डॉ. विल्यम गार्नर सदरलँड</strong> यांनी परिचयात आणली, CST तुमच्या शरीराला स्वतःच्या संतुलनासाठी आणि पुनरुज्जीवनासाठी मार्गदर्शन करते.",
				heroCta: "अपॉइंटमेंट बुक करा",
				// Benefits Section
				benefitsTitle: "आमची वैशिष्ट्ये",
				benefitsSubtitle: "प्रत्येक व्यक्तीचा अनुभव अनोखा असला तरी, येथे काही सामान्य समस्या आहेत ज्यात रुग्णांना क्रेनिओसॅक्रल थेरपीमुळे सकारात्मक बदल दिसून आले आहेत.",
				cat1Title: "स्नायू आणि अस्थी संस्था",
				cat1li1: "संधिवात", cat1li2: "सायटिका", cat1li3: "पाठदुखी", cat1li4: "अंगदुखी (किंवा ताठरपणा)", cat1li5: "कार्पल टनल", cat1li6: "दुखापत किंवा सांधेदुखी", cat1li7: "फायब्रोमायल्जिया", cat1li8: "अपचन / IBS",
				cat2Title: "मज्जासंस्था आणि डोके संबंधित",
				cat2li1: "कानाशी संबंधित (टिनिटस)", cat2li2: "डोकेदुखी / मायग्रेन", cat2li3: "मान किंवा खांदेदुखी", cat2li4: "सायनसचा त्रास", cat2li5: "जबड्याच्या सांध्याचा त्रास (TMJ)", cat2li6: "हायपरॲक्टिव्हिटीपासून आराम", cat2li7: "निद्रानाश (अपुरी झोप)", cat2li8: "चिंता आणि तणाव",
				cat3Title: "भावनिक आणि हार्मोनल आरोग्य",
				cat3li1: "जन्माशी संबंधित आघात", cat3li2: "हार्मोनल समस्या", cat3li3: "मासिक पाळीतील वेदना", cat3li4: "PCOD आणि PCOS वेदना", cat3li5: "नैराश्य (डिप्रेशन)", cat3li6: "भावनिक आघात", cat3li7: "थकवा", cat3li8: "पॅनिक अटॅक (फिट्स)",
				// Stories Section
				storiesTitle: "थेरपीचा अनुभव",
				storiesSubtitle: "ज्यांना आराम आणि आरोग्य परत मिळाले आहे, अशा लोकांच्या वास्तविक अनुभव.",
				storiesDisclaimer: "सर्व अनुभव मागील रुग्णांच्या स्पष्ट संमतीने शेअर केली आहेत. थेरपिस्टद्वारे अनुभवांच वापर सरकारी आणि व्यावसायिक मंडळांद्वारे नियंत्रित केला जातो; आम्ही सर्व नैतिक मार्गदर्शक तत्त्वांचे काटेकोरपणे पालन करतो.",
				t1Quote1: `"मी अनेक वर्षे तीव्र मायग्रेनने त्रस्त होतो आणि मी आशा सोडून दिली होती. पण फक्त दोन CST सत्रांनंतर माझी डोकेदुखी पूर्णपणे नाहीशी झाली. तेव्हापासून मला डोकेदुखीचा त्रास झालेला नाही!"`,
				t1Name1: "- अमोल ",
				t1Quote2: `"मला सायटिकामुळे इतक्या वेदना होत होत्या की मी चालूही शकत नव्हतो. पण तीन CST सत्रांनंतर मला लक्षणीय फरक जाणवला. तेव्हापासून माझ्या वेदना पूर्णपणे कमी झाल्या आहेत."`,
				t1Name2: "- विधेय ",
				t2Quote1: `"मी खूप वाईट अवस्थेत होतो, मला नीट झोप लागत नव्हती आणि चिंता व नैराश्यासाठी गोळ्या घ्याव्या लागत होत्या. मी फक्त दोन CST सत्रे घेतली, पण त्यांनी खूप मदत केली. मला शांत झोप लागायला लागली."`,
				t2Name1: "- समर्थ ",
				t2Quote2: `"मला संधिवात होता आणि सततच्या वेदना आणि त्रासासाठी मी CST सत्र घेतले. त्यांच्या सत्रानंतर, माझ्या 80% वेदना बऱ्या झाल्याचे मला जाणवले. धन्यवाद नारायणी!"`,
				t2Name2: "- पूजा ",
				t3Quote1: `"मी चार वेगवेगळ्या प्रसंगी नारायणी यांच्याकडून CST घेतली आहे: (१) माझ्या पाठीच्या कण्यातील जुन्या तीव्र वेदनांसाठी, (२) माझ्या मनगटातील आणि अंगठ्यातील जुन्या वेदनांसाठी, (३) तीव्र गुडघेदुखीसाठी आणि (४) दाताच्या दुखापतीसाठी सुद्धा. प्रत्येक वेळी, त्यांचे सत्र संपेपर्यंत माझ्या वेदना नाहीशा झाल्या होत्या. माझा हात आज अगदी नवीन झाल्यासारखा वाटतो. माझ्या पाठीच्या कण्याला वर्षांनुवर्षे त्रास झालेला नाही. हे अक्षरशः स्वप्नवत आहे. निःसंशय, नारायणी CST मध्ये सर्वोत्तम आहेत!"`,
				t3Name1: "- जयंत ",
				storiesCta: "अनुभव गॅलरी",
				// About Section
				aboutName: "नारायणी म्हेत्रे",
				aboutTitle: "थेरपीस्टची ओळख",
				aboutIntro: "माझा क्रेनिओसॅक्रल थेरपीमधील प्रवास करिअरची निवड म्हणून नाही, तर <strong>आरोग्याच्या शोधातून</strong> सुरू झाला. या मार्गाने मला शरीर आणि मन दोन्ही विना औषधी स्वस्थ कसे ठेवता येतील याची अनुभूती मिळाली आणि आता माझी इच्छा आहे की एक सुरक्षित, सहानुभूतीपूर्ण जागा तयार करावी, जिथे तुम्हाला तुमच्या स्वतःच्या आरोग्याच्या प्रवासात ऐकले जाईल, समजून घेतले जाईल आणि सक्षम वाटेल.",
				aboutCredTitle: "पात्रता आणि अनुभव",
				aboutCred1: "नोंदणीकृत प्रगत CST थेरपिस्ट आणि CST प्रशिक्षक प्रशिक्षणार्थी",
				aboutCred2: "वेदना निवारण आणि महिलांच्या आरोग्यामध्ये विशेष प्राविण्य",
				aboutCred3: "माजी कार्यकारी सदस्य, पॅसिफिक असोसिएशन ऑफ क्रॅनिओसॅक्रल थेरपी (2023-2025)",
				aboutCred4: "<strong>5 वर्षां </strong>पेक्षा जास्त CST चा प्रत्यक्ष अनुभव, <em>1200+ यशस्वी उपचारां</em>सह",
				aboutCred5: "CST तंत्रांमध्ये (फॅसिआ) सतत शिक्षण आणि प्रगत प्रशिक्षण",
				aboutCred6: "1200+ हून अधिक यशस्वी उपचारांसह ट्रॉमा-इन्फॉर्म्ड प्रॅक्टिस",
				aboutQuote: `"आजार जाण्याची वाट पाहण्याऐवजी, मी आरोग्याकडे परत जाण्यावर विश्वास ठेवते."`,
				// Impact Section
				impactTitle: "आमची वचनबद्धता",
				impactSubtitle: "आम्ही आमच्या रुग्णांना त्यांचे पूर्ण आरोग्य पुन्हा मिळविण्यात मदत करण्यासाठी उच्च दर्जाचे CST उपचार देण्याचा प्रयत्न करतो.",
				impactStat1: "पुन्हा येणाऱ्या रुग्णांचे प्रमाण",
				impactStat2Title: "5 वर्षांत सेवा दिलेले रुग्ण",
				impactStat2Desc: "सर्वांच्या प्रेमाने आणि पाठिंब्याने, महाराष्ट्रातील <strong>पुणे</strong>, <strong>सातारा</strong> आणि <strong>सांगली</strong> यांसारख्या अनेक शहरांमध्ये CST केंद्रे स्थापित केले आहेत. यामध्ये <strong><em>11+</strong> यशस्वी CST शिबिरांचा* समावेश आहे. गरजेनुसार <strong>घरी जाऊन CST उपचार (Home Visits)</strong> देखील दिले जातात.",
				impactCta: "आमच्या ठिकाणांबद्दल जाणून घ्या",
				 // Demystify Section
				demystifyTitle: "क्रेनिओसॅक्रल थेरपी: एक ओळख",
				demystifySubtitle: "निरोगी होण्याच्या ह्या सौम्य मार्गाला समजून घ्या. क्रेनिओसॅक्रल थेरपी ही एक सौम्य स्पर्श चिकित्सा आहे जो शरीरातील खोल तणाव दूर करून तुमच्या जीवनात मोठे बदल घडवू शकतो.",
				acc1Title: "क्रेनिओसॅक्रल थेरपीबद्दल महिती",
				acc1Content: "क्रेनिओसॅक्रल थेरपी शरीराच्या <strong>नैसर्गिक उपचार क्षमतेला</strong> वाढवते. हे अवयव, ऊती (tissues), फॅशिया (fasciae) आणि शरीराच्या मस्क्युलो-स्केलेटल, नर्व्हस, कार्डिओ-व्हस्कुलर, इम्युन सिस्टीम इत्यादी अनेक प्रणालींना फायदा देते. हे खोलवर बसलेला ताण, दुखापत आणि आघात दूर करण्यास मदत करते. हे नवजात बाळांपासून ते वृद्धांपर्यंत, सर्व वयोगटातील लोकांसाठी <em>सुरक्षित आणि प्रभावी</em> आहे.",
				acc2Title: "CST चा इतिहास",
				acc2imgcaption: "डॉ. विल्यम गार्नर सदरलँड",
				acc2Content: "क्रेनिओसॅक्रल थेरपी <strong>डॉ. विल्यम गार्नर सदरलँड</strong> यांनी विकसित केली. 1900 दशकाच्या सुरुवातीला, ह्या अग्रगण्य डॉक्टरांनी शोध लावला की कवटीची हाडे सूक्ष्म हालचालीसाठी तयार केलेली आहेत. त्यांच्या विस्तृत संशोधनाने आणि समर्पणाने ह्या सौम्य, हाताने करण्याच्या तंत्राची निर्मिती झाली, ज्याचा उपयोग त्यांनी शरीराचे नैसर्गिक संतुलन आणि पुनरुज्जीवन क्षमता पुनर्संचयित करण्यासाठी केला. त्यांच्या कार्यामुळे आधुनिक CST चा पाया घातला गेला, ही एक <em>नॉन-इनवेसिव्ह थेरपी</em> आहे जी एका शतकाहून अधिक काळापासून रुग्णांना मदत करत आहे.",
				acc3Title: "सत्रादरम्यान काय अपेक्षा करावी",
				acc3Content: "तुम्ही पूर्ण कपड्यात, एका आरामदायक, कुशन-पॅड असलेल्या टेबलवर आराम करता. <strong>हलक्या स्पर्शाचा</strong> वापर करून, थेरपिस्ट शरीरातील तणावाचे नमुने तपासतात आणि त्यांना हळुवारपणे दुरुस्त करतात. एक सामान्य सत्र 45 ते 60 मिनिटे टिकते आणि शांत, स्वच्छ, खाजगी आणि सुरक्षित वातावरणात होते.",
				acc4Title: "मुख्य फायदे",
				acc4Content: "<li><strong>दीर्घकालीन वेदना</strong> आणि तणावात घट</li><li>झोपेची गुणवत्ता सुधारते आणि पचनक्रिया चांगली होते</li><li>मायग्रेनसारख्या डोकेदुखीपासून आराम</li><li>अंगदुखी आणि संधिवातात मदत करते</li><li><em>शांतता</em> आणि आरोग्याची उत्तम भावना</li>",
				// Contact Section
				contactTitle: "आरोग्य शक्य आहे.",
				contactVideoText: "थेरपीबद्दल एक छोटा व्हिडिओ पहा:",
				contactConsultText: "तुमच्या विशिष्टी व्याधि साठी CST उपयोगी ठरू शकते का आणि उपचार योजनेवर चर्चा करण्यासाठी आम्ही एक सल्ला-सत्र शेड्यूल करू शकतो.",
				contactCta: "नारायणी यांच्यासोबत अपॉइंटमेंट शेड्यूल करा",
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

				
				// Blog Section
				blogTitle: "आमचे नवीनतम लेख",
				blog1Title: "शरीराचे शांत संवाद",
				blog1Desc: "तणावामुळे आपले शरीर कसे जखडले जाते आणि स्थिरता त्यातून मुक्त होण्यास कशी मदत करते, हे जाणून घ्या.",
				blog2Title: "श्वासाशी एकरूप व्हा",
				blog2Desc: "आपल्यापैकी बरेच जण नकळतपणे एका सूक्ष्म चिंतेत जगत असतात, आणि आपला श्वास तणावातून मुक्त करू शकतो ह्याबद्दल अनभिज्ञ असतात.",
				blog3Title: "आरोग्याचे वर्तुळ: श्वास, स्पर्श आणि ध्वनी",
				blog3Desc: "स्पर्श, श्वास आणि ध्वनी तुमच्या शरीराला, भावनांना आणि संपूर्ण आरोग्याला कशी मदत करतात, हे वाचा.",
				blogReadMore: "अधिक वाचा &rarr;",
				blogCta: "आमचे ब्लॉग वाचा"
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


        // --- ORIGINAL PAGE LOGIC ---

        const mobileMenuButton = document.getElementById('mobile-menu-button');
        const mobileMenu = document.getElementById('mobile-menu');

        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', (event) => {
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
            });
        });

        const accordionButtons = document.querySelectorAll('.accordion-button');
        accordionButtons.forEach(button => {
            button.addEventListener('click', () => {
                const isCurrentlyOpen = button.classList.contains('active');
                accordionButtons.forEach(otherButton => {
                    otherButton.classList.remove('active');
                    otherButton.nextElementSibling.style.maxHeight = null;
                });
                if (!isCurrentlyOpen) {
                    button.classList.add('active');
                    const content = button.nextElementSibling;
                    content.style.maxHeight = content.scrollHeight + "px";
                }
            });
        });

        new Swiper('.mySwiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            pagination: { el: '.swiper-pagination', clickable: true },
            breakpoints: {
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
            },
        });
    });