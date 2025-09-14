// src/data/works.ts
export type Work = {
  slug: string;
  title: string;
  year: string;
  role: string;
  desc: string;
  image: string;        
  heroImage?: string;   
  runtime?: string;     
  genre?: string;       
  screenedAt?: string;  
};

export const works: Work[] = [
  {
    slug: "love-emancipate-2019",
    title: "LOVE EMANCIPATE",
    year: "2019",
    role: "WRITER, DIRECTOR, EDITOR",
    desc: "เรื่องราวความรักท่ามกลางการเปลี่ยนผ่านครั้งใหญ่ของแผ่นดิน จากสังคมทาสสู่แรงงานเสรี ความรักของ “อัฐ” กับ “ทิพย์” ต้องฝ่าขนบเดิมและสายตาผู้คน จนกระทั่งประกาศเลิกทาสเปิดทางให้รักนี้ยืนหยัดอย่างมีศักดิ์ศรี ",
    image: "/images/works/love-emancipate.jpg",
    heroImage: "/images/works/love-emancipate.jpg",
    runtime: "30 min",
    genre: "Historical Romance / Drama",
    screenedAt: "Open House event, Phrao Wittayakom School, 2019.",
  },
  {
    slug: "somwang-2019",
    title: "สมหวัง",
    year: "2019",
    role: "WRITER, DIRECTOR, EDITOR",
    desc: "เรื่องราวของ ชมพู่ เด็กสาว ม.4 ที่แอบชอบเพื่อนร่วมโรงเรียน ความรู้สึกที่เก็บงำกลายเป็นจดหมายรักที่ไม่เคยถูกเปิดอ่าน ระหว่างทางเธอได้เรียนรู้ว่า ความรักไม่ได้มีเพียงสถานะแฟน แต่ยังมีความหมายจากเพื่อน ครอบครัว และคนรอบข้าง ไม่ว่าสมหวังหรือผิดหวัง หัวใจก็ยังเต้นแรงได้เสมอ",
    image: "/images/works/somwang.jpg",
    heroImage: "/images/works/somwang.jpg",
    runtime: "20 min",
    genre: "Romantic / Coming-of-age / Drama",
    screenedAt: "Thai Dramatic Arts Class, Phrao Wittayakom School, 2019.",
  },
  {
    slug: "midnight-2019",
    title: "Midnight Mystery",
    year: "2019",
    role: "WRITER, DIRECTOR, EDITOR",
    desc: "เมื่อแก๊งเพื่อนวัยรุ่นกลุ่มหนึ่งแอบท้าทายตำนานบ้านร้างที่ลือกันว่า “ห้ามเข้าเป็นจำนวนคี่ มิฉะนั้นจะถูกพรากชีวิตตอนเที่ยงคืน”… พวกเขาคิดว่าเป็นเพียงเรื่องเล่า แต่แล้วเพื่อนกลับถูกฆ่าทีละคน ความจริงที่รออยู่เบื้องหลังคือ “อาถรรพ์สยอง” หรือ “ฆาตกรในหมู่เพื่อน” กันแน่?",
    image: "/images/works/Midnight.jpg",
    heroImage: "/images/works/Midnight.jpg",
    runtime: "10 min",
    genre: "Supernatural / Horror / Mystery",
    screenedAt: "English for Communication Class, Phrao Wittayakom School, 2019.",
  },
  {
    slug: "jao-jom-thap-2025",
    title: "เจ้าจอมทัพ",
    year: "2025",
    role: "WRITER",
    desc: "ท่ามกลางม่านหมอกเมืองเหนือ เสียงกลองสะบัดชัยยังสะท้อนก้อง โอบอุ้มความทรงจำจากกาลก่อนให้หวนคืน… ความรักของเขาทั้งสองไม่เคยเลือนหาย และทุกครั้งที่ชะตาเวียนบรรจบ หัวใจทั้งคู่ก็ยังถูกนำพาให้กลับมาเคียงข้างกันอีกครั้ง",
    image: "/images/works/jao-jom-thap.jpg",
    heroImage: "/images/works/jao-jom-thap.jpg",
    runtime: "-",
    genre: "Historical Romance/ Supernatural Romance / Drama",
    screenedAt: "To be published on ReadAWrite (Coming Soon)",
  },
];