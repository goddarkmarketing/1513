import type { ArticleBlock, ArticleFaq } from "@/lib/types";

export type ArticleBodyCopy = {
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  coverAlt: string;
  blocks: ArticleBlock[];
  faqs: ArticleFaq[];
};

type LocaleCode = "th" | "en" | "zh";

/**
 * Rich SEO article bodies by slug + locale.
 * Focus: Phuket Airport, beaches, viewpoints, and pier transfers.
 */
export const articleBodies: Record<
  string,
  Partial<Record<LocaleCode, ArticleBodyCopy>>
> = {
  "phuket-airport-to-patong-taxi": {
    th: {
      title: "แท็กซี่สนามบินภูเก็ตไปป่าตอง ราคา เวลา และวิธีจอง",
      excerpt:
        "สรุปเส้นทางสนามบินภูเก็ต (HKT) ไปหาดป่าตอง ใช้เวลากี่นาที ราคาเริ่มต้นเท่าไหร่ เลือกประเภทรถยังไง และจองรถรับส่งส่วนตัวอย่างไรให้ชัวร์",
      metaTitle: "แท็กซี่สนามบินภูเก็ตไปป่าตอง | ราคา เวลา จองออนไลน์",
      metaDescription:
        "คู่มือแท็กซี่สนามบินภูเก็ตไปป่าตอง: ระยะทาง ประมาณเวลา ราคา ECO และวิธีจองรถรับส่งส่วนตัวพร้อม e-Voucher กับ phuketlinkstaxi-tour",
      coverAlt: "วิวชายหาดและภูเขาภูเก็ต — เส้นทางจากสนามบินสู่ป่าตอง",
      blocks: [
        {
          type: "p",
          text: "หลายคนค้นหาคำว่า “แท็กซี่สนามบินภูเก็ตไปป่าตอง” ทันทีหลังจองโรงแรม เพราะอยากรู้ว่าราคาประมาณเท่าไหร่ ใช้เวลานานไหม และควรรีบจองล่วงหน้าหรือรอที่สนามบินก็พอ บทความนี้สรุปจากเส้นทางจริงในตารางราคาของ phuketlinkstaxi-tour ซึ่งมีฐานบริการหลักที่ภูเก็ต",
        },
        { type: "h2", text: "สนามบินภูเก็ตไปป่าตอง ไกลแค่ไหน" },
        {
          type: "p",
          text: "จากสนามบินนานาชาติภูเก็ต (HKT) ไปโซนหาดป่าตอง ระยะทางโดยประมาณราว 34 กิโลเมตร ใช้เวลาเดินทางประมาณ 60–70 นาทีในสภาพการจราจรปกติ ช่วงเย็นหรือวันหยุดอาจช้ากว่านี้เพราะรถแน่นบริเวณทางขึ้นเขาและทางเข้าป่าตอง",
        },
        {
          type: "p",
          text: "ป่าตองเป็นจุดพักยอดนิยมของนักท่องเที่ยวภูเก็ต มีโรงแรม ร้านอาหาร และบรรยากาศชายหาดที่ชัดเจน การมีรถรับส่งส่วนตัวตั้งแต่สนามบินช่วยให้ลงจากเครื่องแล้วตรงไปห้องพักได้ทันที โดยไม่ต้องลากกระเป๋าต่อคิวรถสาธารณะ",
        },
        { type: "h2", text: "ราคาแท็กซี่สนามบินภูเก็ตไปป่าตอง" },
        {
          type: "p",
          text: "ในตารางราคาอย่างเป็นทางการของเรา เส้นทางสนามบินภูเก็ต ↔ ป่าตอง เริ่มต้นที่รถ ECO ประมาณ ฿800 ต่อเที่ยว (ราคาอาจต่างตามประเภทรถ เช่น PREM, SUV, VAN) ราคารวมค่าทางด่วนและที่จอดตามเงื่อนไขบริการปกติ",
        },
        {
          type: "p",
          text: "หากรับช่วงกลางคืนเวลา 00:00–04:59 ตามเวลากรุงเทพฯ จะมีเซอร์วิสชาร์จคนขับเพิ่ม ฿200 ต่อออเดอร์ และควรจองล่วงหน้าอย่างน้อย 24 ชั่วโมงก่อนเวลารับ",
        },
        { type: "h3", text: "เลือกรถแบบไหนดี" },
        {
          type: "ul",
          items: [
            "คู่รักหรือเดินทาง 1–3 คนพร้อมกระเป๋าเล็ก: รถ ECO / PREM มักเพียงพอ",
            "ครอบครัวหรือกระเป๋าใหญ่: เลือกรถตู้ VAN จะจุได้สบายกว่า",
            "ต้องการเบาะเด็ก: แจ้งตอนจองได้",
          ],
        },
        { type: "h2", text: "จองล่วงหน้าดีกว่ารอแท็กซี่ที่สนามบินไหม" },
        {
          type: "p",
          text: "การจองรถรับส่งส่วนตัวล่วงหน้าเหมาะกับคนที่อยากล็อกราคาและจุดรับไว้ก่อน โดยเฉพาะเที่ยวบินดึก ครอบครัวที่มีเด็ก หรือผู้ที่ต้องการให้คนขับถือป้ายรอ เมื่อจองกับเรา คุณจะได้ e-Voucher แสดงเลขที่จองและรายละเอียดเส้นทาง",
        },
        {
          type: "p",
          text: "พร้อมเดินทางแล้ว? เริ่มจาก [หน้าจอง](/booking) หรือดูบริการ [รับส่งสนามบิน](/airport-transfer)",
        },
      ],
      faqs: [
        {
          question: "สนามบินภูเก็ตไปป่าตองใช้เวลานานไหม?",
          answer:
            "โดยประมาณ 60–70 นาทีในสภาพปกติ ระยะทางราว 34 กม. อาจช้ากว่าในช่วงรถติด",
        },
        {
          question: "ราคาเริ่มต้นเท่าไหร่?",
          answer: "รถ ECO ประมาณ ฿800 ต่อเที่ยว ตามตารางราคาอย่างเป็นทางการ",
        },
        {
          question: "รับกลางคืนมีค่าเพิ่มไหม?",
          answer: "เวลารับ 00:00–04:59 ตามเวลากรุงเทพฯ เพิ่ม ฿200 ต่อออเดอร์",
        },
      ],
    },
    en: {
      title: "Phuket Airport to Patong Taxi: Price, Time & How to Book",
      excerpt:
        "A clear guide to Phuket Airport (HKT) to Patong Beach: distance, travel time, starting ECO fare, vehicle choice, and how to book a private transfer.",
      metaTitle: "Phuket Airport to Patong Taxi | Price, Time, Online Booking",
      metaDescription:
        "Plan your Phuket Airport to Patong taxi: about 34 km, ~60–70 minutes, ECO from ฿800, and how to book a private transfer with an e-Voucher.",
      coverAlt: "Phuket beach and hillside views on the way toward Patong",
      blocks: [
        {
          type: "p",
          text: "Many travelers search for “Phuket Airport to Patong taxi” right after booking a hotel. They want a realistic price, travel time, and whether to pre-book. This guide follows phuketlinkstaxi-tour’s published route sheet — we are based in Phuket.",
        },
        { type: "h2", text: "How far is Phuket Airport from Patong?" },
        {
          type: "p",
          text: "From Phuket International Airport (HKT) to the Patong Beach area is about 34 km and roughly 60–70 minutes in normal traffic. Evenings and holidays can take longer around the hills and Patong access roads.",
        },
        {
          type: "p",
          text: "Patong is one of Phuket’s busiest beach hubs — hotels, restaurants, and a classic west-coast shoreline. A private transfer from the airport means you go straight to your room without taxi queues.",
        },
        { type: "h2", text: "Phuket Airport to Patong taxi price" },
        {
          type: "p",
          text: "On our official tariff, Phuket Airport ↔ Patong starts at about ฿800 one way for ECO. PREM, SUV, and VAN rates are higher by vehicle class. Tolls and parking are included under standard service terms.",
        },
        {
          type: "p",
          text: "Pickups from 00:00–04:59 Bangkok time add a ฿200 night driver surcharge per order. Book at least 24 hours ahead when possible.",
        },
        { type: "h3", text: "Which vehicle should I choose?" },
        {
          type: "ul",
          items: [
            "Couples or 1–3 guests with light bags: ECO / PREM is usually enough",
            "Families or large luggage: choose a VAN",
            "Child seat: request it when booking",
          ],
        },
        { type: "h2", text: "Why pre-book instead of waiting at the airport?" },
        {
          type: "p",
          text: "Pre-booking locks the fare and meeting point — ideal for late flights, families, or meet & greet with a name sign. You receive an e-Voucher with your booking details right away.",
        },
        {
          type: "p",
          text: "Ready to go? Start from our [booking page](/booking) or see [Airport Transfer](/airport-transfer).",
        },
      ],
      faqs: [
        {
          question: "How long is Phuket Airport to Patong?",
          answer: "About 60–70 minutes and roughly 34 km in normal conditions.",
        },
        {
          question: "What is the starting fare?",
          answer: "ECO from about ฿800 one way on our official sheet.",
        },
        {
          question: "Is there a night surcharge?",
          answer: "Yes — ฿200 for pickups between 00:00–04:59 Bangkok time.",
        },
      ],
    },
  },

  "phuket-west-coast-beaches-transfer": {
    th: {
      title: "รับส่งชายฝั่งตะวันตกภูเก็ต: กมลา กะรน กะตะ",
      excerpt:
        "รถรับส่งส่วนตัวจากสนามบินภูเก็ตไปกมลา กะรน และกะตะ — เวลาเดินทาง ราคา และเคล็ดลับส่งโรงแรมริมทะเล",
      metaTitle: "รับส่งกมลา กะรน กะตะ | จากสนามบินภูเก็ต",
      metaDescription:
        "วางแผนรับส่งสนามบินภูเก็ตไปชายหาดฝั่งตะวันตก กมลา กะรน กะตะ พร้อมราคาเริ่มต้นและเคล็ดลับจอง",
      coverAlt: "วิวชายฝั่งภูเก็ตยามเย็น — กมลา กะรน กะตะ",
      blocks: [
        {
          type: "p",
          text: "ชายฝั่งตะวันตกของภูเก็ตคือโซนที่หลายคนจองโรงแรมเพื่อดูพระอาทิตย์ตก กมลาเงียบกว่า ป่าตอง กะรนและกะตะมีหาดสวยและวิวเนินเขาชัดเจน รถรับส่งส่วนตัวจากสนามบินช่วยให้ถึงรีสอร์ทพร้อมกระเป๋าโดยไม่ต้องเปลี่ยนรถหลายต่อ",
        },
        { type: "h2", text: "ระยะทางและเวลาโดยประมาณจาก HKT" },
        {
          type: "ul",
          items: [
            "กมลา: ประมาณ 27 กม. ~57 นาที — ECO เริ่มราว ฿600",
            "กะรน: ประมาณ 41 กม. ~63 นาที — ECO เริ่มราว ฿900",
            "กะตะ: ประมาณ 46 กม. ~70 นาที — ECO เริ่มราว ฿900",
          ],
        },
        {
          type: "p",
          text: "เวลาจริงขึ้นกับสภาพจราจร โดยเฉพาะช่วงเย็นที่รถขึ้นเขาและทางเข้าชายหาดหนาแน่น",
        },
        { type: "h2", text: "เคล็ดลับสำหรับทริปชมวิว" },
        {
          type: "ul",
          items: [
            "แจ้งชื่อโรงแรมให้ชัด — โซนกะตะ/กะรนมีหลายทางเข้า",
            "ครอบครัวหรือกระเป๋าดำน้ำ: เลือกรถตู้จะสะดวกกว่า",
            "ถ้าอยากแวะจุดชมวิวระหว่างทาง แจ้งตอนจองหรือเลือกเหมารถรายวัน",
          ],
        },
        {
          type: "p",
          text: "จองได้ที่ [หน้าจอง](/booking) หรือดู [รับส่งชายหาด](/beach-transfer)",
        },
      ],
      faqs: [
        {
          question: "กมลากับกะตะเส้นไหนใกล้สนามบินกว่า?",
          answer: "กมลาใกล้กว่า โดยทั่วไปใช้เวลาน้อยกว่ากะตะและกะรน",
        },
        {
          question: "ราคาเปลี่ยนตามโรงแรมไหม?",
          answer:
            "ราคาอ้างอิงตามโซนชายหาดในตาราง หากโรงแรมอยู่นอกโซนมาตรฐาน ทีมงานจะยืนยันราคาให้",
        },
      ],
    },
    en: {
      title: "Phuket West Coast Beaches: Kamala, Karon & Kata Transfers",
      excerpt:
        "Private transfers from Phuket Airport to Kamala, Karon, and Kata — travel times, fares, and tips for west-coast hotel drop-offs with sea views.",
      metaTitle: "Kamala Karon Kata Transfer | From Phuket Airport",
      metaDescription:
        "Plan Phuket Airport transfers to Kamala, Karon, and Kata with guide times, starting ECO fares, and booking tips.",
      coverAlt: "Phuket west-coast evening light over hills and sea",
      blocks: [
        {
          type: "p",
          text: "Phuket’s west coast is where many guests book hotels for sunset views. Kamala feels quieter than Patong; Karon and Kata offer classic beach days with hillside scenery. A private airport transfer gets you to the resort with luggage in one ride.",
        },
        { type: "h2", text: "Distance and time from HKT" },
        {
          type: "ul",
          items: [
            "Kamala: about 27 km, ~57 minutes — ECO from about ฿600",
            "Karon: about 41 km, ~63 minutes — ECO from about ฿900",
            "Kata: about 46 km, ~70 minutes — ECO from about ฿900",
          ],
        },
        {
          type: "p",
          text: "Real timing depends on traffic, especially in the evening on hillside and beach access roads.",
        },
        { type: "h2", text: "Tips for a scenic stay" },
        {
          type: "ul",
          items: [
            "Share the exact hotel name — Kata/Karon have multiple access roads",
            "Families or dive gear: a van is more comfortable",
            "Want viewpoint stops en route? Tell us when booking or choose a day charter",
          ],
        },
        {
          type: "p",
          text: "Book on the [booking page](/booking) or see [Beach Transfer](/beach-transfer).",
        },
      ],
      faqs: [
        {
          question: "Which is closer from the airport — Kamala or Kata?",
          answer: "Kamala is usually closer and quicker than Kata or Karon.",
        },
        {
          question: "Does the fare change by hotel?",
          answer:
            "Fares follow beach-zone rows on our sheet. If your hotel sits outside the listed zone, we confirm the price.",
        },
      ],
    },
  },

  "private-car-with-driver-phuket": {
    th: {
      title: "เช่ารถพร้อมคนขับในภูเก็ต: เมื่อไหร่คุ้มกว่าแท็กซี่จุดต่อจุด",
      excerpt:
        "ความต่างระหว่างเหมาวัน/ชั่วโมงกับแท็กซี่จุดต่อจุดในภูเก็ต เหมาะกับใคร และใช้ชมวิว จุดชมวิว ชายหาดอย่างไร",
      metaTitle: "เช่ารถพร้อมคนขับภูเก็ต | เหมาวัน ชมวิว",
      metaDescription:
        "เปรียบเทียบรถเช่าพร้อมคนขับกับรับส่งจุดต่อจุดในภูเก็ต สำหรับทริปชมวิวหลายจุดในวันเดียว",
      coverAlt: "รถรับส่งส่วนตัวพร้อมฉากวิวภูเก็ต",
      blocks: [
        {
          type: "p",
          text: "ถ้าวันหนึ่งคุณอยากไปหลายจุด — จุดชมวิว ชายหาด วัดหรือตลาด — การเหมารถพร้อมคนขับในภูเก็ตมักคุ้มกว่าจองแท็กซี่ทีละเส้นทาง คุณกำหนดจังหวะถ่ายรูปและพักได้เอง โดยมีฐานบริการของเราอยู่ที่ภูเก็ต",
        },
        { type: "h2", text: "จุดต่อจุด vs เหมาวัน" },
        {
          type: "ul",
          items: [
            "จุดต่อจุด: เหมาะกับสนามบิน ↔ โรงแรม หรือโรงแรม ↔ ท่าเรือ ราคาตายตัวตามตาราง",
            "เหมาชั่วโมง/วัน: เหมาะกับหลายจุดหยุด รอถ่ายรูป และเปลี่ยนแผนระหว่างวัน",
          ],
        },
        { type: "h2", text: "ไอเดียทริปชมวิวภูเก็ต" },
        {
          type: "ul",
          items: [
            "เช้า: จุดชมวิวหรือพระใหญ่ แล้วลงชายหาดฝั่งตะวันตก",
            "บ่าย: กะตะ/กะรน หรือลากูน่า ตามโรงแรมที่พัก",
            "เย็น: จุดชมพระอาทิตย์ตก แล้วกลับโรงแรม",
          ],
        },
        {
          type: "p",
          text: "สอบถามแพ็กเกจเหมาวันได้ที่ [ติดต่อเรา](/contact) หรือเริ่มจองเส้นทางที่ [หน้าจอง](/booking)",
        },
      ],
      faqs: [
        {
          question: "เหมาวันรวมค่าน้ำมันไหม?",
          answer:
            "เงื่อนไขเหมาวันจะยืนยันตอนจอง โดยทั่วไปครอบคลุมคนขับและรถตามแพ็กเกจที่เลือก",
        },
        {
          question: "ใช้รถตู้ได้ไหม?",
          answer: "ได้ครับ เหมาะกับครอบครัวหรือกลุ่มที่ต้องการพื้นที่สัมภาระมากขึ้น",
        },
      ],
    },
    en: {
      title: "Private Car with Driver in Phuket: When It Makes Sense",
      excerpt:
        "How charter-by-day or by-hour differs from point-to-point taxis in Phuket, who it suits, and how to explore viewpoints and beaches with a driver.",
      metaTitle: "Private Car with Driver Phuket | Day Charter & Views",
      metaDescription:
        "Compare Phuket day charter vs point-to-point taxis for multi-stop viewpoint and beach days.",
      coverAlt: "Private transfer car against Phuket scenery",
      blocks: [
        {
          type: "p",
          text: "If your day includes multiple stops — viewpoints, beaches, a temple, or a market — a private car with driver in Phuket is often better value than booking each leg separately. You control photo stops and timing. We are based in Phuket.",
        },
        { type: "h2", text: "Point-to-point vs day charter" },
        {
          type: "ul",
          items: [
            "Point-to-point: best for airport ↔ hotel or hotel ↔ pier with a fixed sheet fare",
            "Hourly/daily charter: best for several stops, waiting for photos, and flexible plans",
          ],
        },
        { type: "h2", text: "Sample Phuket scenic day" },
        {
          type: "ul",
          items: [
            "Morning: viewpoint or Big Buddha, then west-coast beach time",
            "Afternoon: Kata/Karon or Laguna depending on your hotel",
            "Evening: sunset lookout, then return to the hotel",
          ],
        },
        {
          type: "p",
          text: "Ask about day packages via [Contact](/contact) or start a route on the [booking page](/booking).",
        },
      ],
      faqs: [
        {
          question: "Does a day charter include fuel?",
          answer:
            "Package terms are confirmed when you book; they typically cover the car and driver for the selected plan.",
        },
        {
          question: "Can I book a van?",
          answer: "Yes — vans suit families or groups with more luggage.",
        },
      ],
    },
  },

  "phuket-airport-night-transfer": {
    th: {
      title: "รับส่งสนามบินภูเก็ตกลางคืน: สิ่งที่ควรรู้ก่อนเครื่องลง",
      excerpt:
        "ถึง HKT ดึก? รู้จักช่วงเซอร์วิสชาร์จกลางคืน กติกาจองล่วงหน้า และวิธีพบคนขับในภูเก็ตหลังมืด",
      metaTitle: "รับส่งสนามบินภูเก็ตกลางคืน | ค่าเพิ่มและเคล็ดลับ",
      metaDescription:
        "คู่มือรับส่งสนามบินภูเก็ตกลางคืน: ช่วง 00:00–04:59 เพิ่ม ฿200 จองล่วงหน้า และจุดพบคนขับ",
      coverAlt: "บรรยากาศสนามบินและท้องฟ้ายามค่ำ — ภูเก็ต",
      blocks: [
        {
          type: "p",
          text: "เที่ยวบินเข้าภูเก็ตดึกเป็นเรื่องปกติ การจองรถรับส่งส่วนตัวล่วงหน้าช่วยให้มีคนขับรอที่จุดขาเข้าพร้อมป้ายชื่อ โดยไม่ต้องกังวลเรื่องคิวหรือราคาต่อรองหลังมืด",
        },
        { type: "h2", text: "เซอร์วิสชาร์จกลางคืน" },
        {
          type: "p",
          text: "หากเวลารับอยู่ในช่วง 00:00–04:59 ตามเวลากรุงเทพฯ มีเซอร์วิสชาร์จคนขับ ฿200 ต่อออเดอร์ ราคานี้คิดเพิ่มจากค่าโดยสารตามตารางของเส้นทางนั้น เช่น ไปป่าตองหรือกะตะ",
        },
        { type: "h2", text: "จองล่วงหน้าและพบคนขับ" },
        {
          type: "ul",
          items: [
            "แนะนำจองอย่างน้อย 24 ชั่วโมงก่อนเวลารับ",
            "แจ้งหมายเลขไฟลต์เพื่อให้ติดตามดีเลย์ได้",
            "ที่สนามบินภูเก็ต คนขับรอที่จุดขาเข้าพร้อมป้ายชื่อ",
          ],
        },
        {
          type: "p",
          text: "ดูเส้นทางยอดนิยมได้ในบทความ [สนามบินภูเก็ตไปป่าตอง](/articles/phuket-airport-to-patong-taxi) หรือจองที่ [หน้าจอง](/booking)",
        },
      ],
      faqs: [
        {
          question: "กลางคืนคิดเพิ่มเท่าไหร่?",
          answer: "฿200 ต่อออเดอร์ สำหรับเวลารับ 00:00–04:59 ตามเวลากรุงเทพฯ",
        },
        {
          question: "05:00 น. ยังคิดกลางคืนไหม?",
          answer: "ตามกฎปัจจุบัน ช่วงกลางคืนจบก่อน 05:00 น.",
        },
      ],
    },
    en: {
      title: "Phuket Airport Night Transfer: What to Know Before You Land",
      excerpt:
        "Late arrival at HKT? Learn the night surcharge window, advance booking rule, and how to meet your driver after dark in Phuket.",
      metaTitle: "Phuket Airport Night Transfer | Surcharge & Booking Tips",
      metaDescription:
        "Phuket Airport night transfer guide: 00:00–04:59 ฿200 driver surcharge, 24-hour advance booking, and arrivals meet & greet.",
      coverAlt: "Evening sky near Phuket Airport",
      blocks: [
        {
          type: "p",
          text: "Late arrivals into Phuket are common. Pre-booking a private transfer means a driver waits at arrivals with a name sign — no late-night fare haggling or long taxi queues.",
        },
        { type: "h2", text: "Night surcharge" },
        {
          type: "p",
          text: "Pickups between 00:00–04:59 Bangkok time add a ฿200 night driver surcharge per order on top of the route fare (for example Patong or Kata).",
        },
        { type: "h2", text: "Booking and meeting your driver" },
        {
          type: "ul",
          items: [
            "Book at least 24 hours ahead when you can",
            "Share your flight number so we can track delays",
            "At Phuket Airport, your driver waits at arrivals with a name sign",
          ],
        },
        {
          type: "p",
          text: "See [Phuket Airport to Patong](/articles/phuket-airport-to-patong-taxi) or book on the [booking page](/booking).",
        },
      ],
      faqs: [
        {
          question: "How much is the night surcharge?",
          answer: "฿200 per order for pickups 00:00–04:59 Bangkok time.",
        },
        {
          question: "Does 05:00 count as night?",
          answer: "Under current rules, the night window ends before 05:00.",
        },
      ],
    },
  },

  "phuket-viewpoint-day-transfer": {
    th: {
      title: "ทริปชมวิวภูเก็ตหนึ่งวัน: จุดชมวิวด้วยรถส่วนตัว",
      excerpt:
        "วางแผนวันในภูเก็ตกับพระใหญ่ จุดชมวิวชายฝั่ง และชายหาด — เคล็ดลับจับเวลาถ่ายรูปโดยไม่เร่งรีบ",
      metaTitle: "ทริปชมวิวภูเก็ต | รถส่วนตัวจุดชมวิว",
      metaDescription:
        "ไอเดียทริปชมวิวภูเก็ตหนึ่งวัน พระใหญ่ จุดชมวิว และชายหาด ด้วยรถรับส่งส่วนตัว",
      coverAlt: "ท้องฟ้าสีทองและวิวทะเลภูเก็ตยามเย็น",
      blocks: [
        {
          type: "p",
          text: "ภูเก็ตมีจุดถ่ายรูปที่คนอยากแวะหลายแห่งในวันเดียว — พระใหญ่ มุมมองเนินเขา และชายหาดฝั่งตะวันตก รถส่วนตัวช่วยให้ย้ายจุดได้ตามแสงและสภาพอากาศ โดยไม่ต้องลากกระเป๋าขึ้นลงรถสาธารณะ",
        },
        { type: "h2", text: "โครงวันแบบชมวิว" },
        {
          type: "ol",
          items: [
            "เช้า: จุดชมวิวหรือพระใหญ่ ขณะแสงยังนุ่ม",
            "สาย–บ่าย: ชายหาดที่พักหรือโซนใกล้เคียง",
            "เย็น: จุดชมพระอาทิตย์ตก แล้วกลับโรงแรม",
          ],
        },
        { type: "h2", text: "ทำไมใช้รถส่วนตัว" },
        {
          type: "ul",
          items: [
            "จอดรอถ่ายรูปได้โดยไม่กังวลเรื่องมิเตอร์",
            "เลือกเส้นทางเลี่ยงรถติดช่วงเย็นได้",
            "เหมาะกับครอบครัว คนสูงอายุ หรือกลุ่มเพื่อน",
          ],
        },
        {
          type: "p",
          text: "สนใจเหมาวันชมวิว ติดต่อที่ [ติดต่อเรา](/contact) หรือดู [เช่ารถพร้อมคนขับในภูเก็ต](/articles/private-car-with-driver-phuket)",
        },
      ],
      faqs: [
        {
          question: "ควรเผื่อเวลากี่ชั่วโมง?",
          answer:
            "ทริปชมวิวครึ่งวันมักใช้ 4–6 ชั่วโมง ส่วนเต็มวันยืดหยุ่นกว่าสำหรับการแวะหลายจุด",
        },
        {
          question: "ขึ้นพระใหญ่มีบันไดเยอะไหม?",
          answer:
            "มีทางเดินและบันได — แจ้งคนขับหากต้องการจุดจอดที่สะดวกขึ้นลง",
        },
      ],
    },
    en: {
      title: "Phuket Viewpoint Day Trips: Scenic Stops with a Private Car",
      excerpt:
        "Plan a Phuket day with Big Buddha, coastal viewpoints, and beach stops — private car timing tips for photos without rushing.",
      metaTitle: "Phuket Viewpoint Day Trip | Private Car Scenic Stops",
      metaDescription:
        "Ideas for a Phuket scenic day — Big Buddha, coastal lookouts, and beaches — with a private transfer car.",
      coverAlt: "Golden-hour sky and Phuket sea views",
      blocks: [
        {
          type: "p",
          text: "Phuket packs several photo stops into one day — Big Buddha, hillside lookouts, and west-coast beaches. A private car lets you move with the light and weather without dragging bags through shared vans.",
        },
        { type: "h2", text: "A simple scenic outline" },
        {
          type: "ol",
          items: [
            "Morning: viewpoint or Big Buddha while light is soft",
            "Late morning–afternoon: your beach area or a nearby bay",
            "Evening: sunset lookout, then hotel return",
          ],
        },
        { type: "h2", text: "Why a private car helps" },
        {
          type: "ul",
          items: [
            "Wait for photos without watching a meter",
            "Adjust routes around evening traffic",
            "Comfortable for families, seniors, or friend groups",
          ],
        },
        {
          type: "p",
          text: "Ask about a scenic day charter via [Contact](/contact) or read [Private car with driver in Phuket](/articles/private-car-with-driver-phuket).",
        },
      ],
      faqs: [
        {
          question: "How many hours should I allow?",
          answer:
            "A half-day scenic loop often needs 4–6 hours; a full day is more flexible for multiple stops.",
        },
        {
          question: "Is Big Buddha a lot of stairs?",
          answer:
            "There are walkways and steps — tell your driver if you need the most convenient drop-off.",
        },
      ],
    },
  },

  "phuket-pier-island-transfer": {
    th: {
      title: "รับส่งท่าเรือภูเก็ตไปเที่ยวเกาะ: รัษฎาและจุดขึ้นเรือ",
      excerpt:
        "จากโรงแรมหรือสนามบินไปท่าเรือภูเก็ตสำหรับเรือไปพีพีและเกาะต่าง ๆ — จังหวะเวลา กระเป๋า และรับกลับหลังพระอาทิตย์ตก",
      metaTitle: "รับส่งท่าเรือภูเก็ต | รัษฎา เที่ยวเกาะ",
      metaDescription:
        "คู่มือรับส่งท่าเรือในภูเก็ตสำหรับทริปเกาะ จังหวะเรือ และเคล็ดลับกระเป๋า",
      coverAlt: "ท่าเรือและเส้นทางทะเลจากฝั่งภูเก็ต",
      blocks: [
        {
          type: "p",
          text: "ทริปเกาะจากภูเก็ตเริ่มบนบก — ต้องถึงท่าเรือให้ทันรอบเรือ รถรับส่งส่วนตัวจากโรงแรมหรือสนามบินภูเก็ตช่วยให้ถึงจุดขึ้นเรือโดยไม่เร่งและไม่ลากกระเป๋าหลายต่อ",
        },
        { type: "h2", text: "ควรถึงท่าเรือเมื่อไหร่" },
        {
          type: "p",
          text: "เผื่อเวลาเช็คอินและขึ้นเรือ แนะนำถึงท่าเรืออย่างน้อย 45–60 นาทีก่อนเรือออก โดยเฉพาะไฮซีซัน แจ้งรอบเรือตอนจองเพื่อให้คนขับวางแผนเส้นทางเลี่ยงรถติด",
        },
        { type: "h2", text: "กระเป๋าและการรับกลับ" },
        {
          type: "ul",
          items: [
            "รถตู้เหมาะกับกลุ่มที่ขึ้นเรือรอบเดียวกัน",
            "จองรับกลับที่ท่าเรือเมื่อเรือเทียบ — มีประโยชน์มากหากถึงหลังมืด",
            "ถ้าบินออกวันรุ่งขึ้น เผื่อเวลาเผื่อเรือดีเลย์",
          ],
        },
        {
          type: "p",
          text: "จองรับส่งท่าเรือได้ที่ [หน้าจอง](/booking) หรือดู [รับส่งท่าเรือ](/pier-transfer)",
        },
      ],
      faqs: [
        {
          question: "รับจากสนามบินตรงไปท่าเรือได้ไหม?",
          answer: "ได้ครับ แจ้งรอบเรือและท่าเรือปลายทางตอนจอง",
        },
        {
          question: "มีบริการรอที่ท่าเรือไหม?",
          answer:
            "สำหรับการรับกลับ สามารถนัดเวลารอได้ — แจ้งรายละเอียดตอนจอง",
        },
      ],
    },
    en: {
      title: "Phuket Pier Transfer for Island Trips: Rassada & Beyond",
      excerpt:
        "Hotel or airport to Phuket piers for Phi Phi and island boats — timing, luggage tips, and return pickups after sunset.",
      metaTitle: "Phuket Pier Transfer | Island Boats & Rassada",
      metaDescription:
        "Practical Phuket pier transfer tips for island days — timing, luggage, and return pickups.",
      coverAlt: "Pier and sea routes from the Phuket side",
      blocks: [
        {
          type: "p",
          text: "Island days from Phuket start on land — you need to reach the pier on time. A private transfer from your hotel or Phuket Airport gets you to the boat with luggage in one ride.",
        },
        { type: "h2", text: "When to arrive at the pier" },
        {
          type: "p",
          text: "Allow time for check-in and boarding. Aim to arrive at least 45–60 minutes before departure in peak season. Share your boat time when booking so the driver can plan around traffic.",
        },
        { type: "h2", text: "Luggage and return pickups" },
        {
          type: "ul",
          items: [
            "Vans suit groups on the same boat departure",
            "Book a return pier pickup — especially useful after dark",
            "If you fly out the next morning, leave buffer time for boat delays",
          ],
        },
        {
          type: "p",
          text: "Book pier transfers on the [booking page](/booking) or see [Pier Transfer](/pier-transfer).",
        },
      ],
      faqs: [
        {
          question: "Can you go airport straight to the pier?",
          answer: "Yes — share the boat time and pier when you book.",
        },
        {
          question: "Do you wait at the pier for returns?",
          answer: "Return pickups can be timed — confirm details when booking.",
        },
      ],
    },
  },
};

export function getArticleBody(
  slug: string,
  locale: string
): ArticleBodyCopy | undefined {
  const entry = articleBodies[slug];
  if (!entry) return undefined;
  const key = (locale === "th" || locale === "zh" ? locale : "en") as LocaleCode;
  return entry[key] ?? entry.en ?? entry.th;
}
