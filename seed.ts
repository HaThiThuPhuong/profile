import db, { initDb } from './src/lib/db.js';

initDb();

// Seed Profile
const profileStmt = db.prepare(`
  INSERT OR REPLACE INTO profile (id, full_name, job_title_model, job_title_ba, bio, avatar_url, fb_link, ig_link, zalo_link, linkedin_link, height, bust, waist, hips)
  VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

profileStmt.run(
  'Hà Thị Thu Phương',
  'Editorial Muse',
  'Business Analyst Professional',
  'Mục tiêu nghề nghiệp: Trở thành một BA xuất sắc, cầu nối hoàn hảo giữa công nghệ và mỹ thuật. Creating logical solutions with an aesthetic soul.',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80',
  'https://www.facebook.com/share/17zvLV3sdQ/',
  'https://www.instagram.com/thuphuong_yams?igsh=a3d2Y3Vvb25vbWNh',
  'https://zalo.me/0325706636',
  'https://github.com/phuongthu',
  178,
  84,
  60,
  89
);

// Seed Assets (Gallery, Lookbook, Banner)
const assetStmt = db.prepare(`
  INSERT INTO assets (type, url, title, date, photographer, makeup, location, grid_class, concept_vibe, metadata)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const modelImages = [
  { 
    type: 'model_diary', 
    url: 'https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?auto=format&fit=crop&q=80', 
    title: 'Nàng thơ mùa hạ', 
    date: 'Tháng 04/2026', 
    photographer: '@lucien.paris', 
    makeup: '@lily.beauty', 
    location: 'Le Marais, Paris', 
    grid_class: 'col-span-2 row-span-2',
    metadata: JSON.stringify({
      photo: { name: '@lucien.paris', link: 'https://instagram.com/lucien.paris' },
      makeup: { name: '@lily.beauty', link: 'https://instagram.com/lily.beauty' },
      location: { name: 'Le Marais, Paris', lat: 48.8588, lng: 2.3588 }
    })
  },
  { 
    type: 'model_diary', 
    url: 'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&q=80', 
    title: 'Ánh dương rạng ngời', 
    date: 'Tháng 03/2026', 
    photographer: '@marc_studio', 
    makeup: '@sophie_look', 
    location: 'Nice, Riviera', 
    grid_class: 'col-span-2 row-span-1',
    metadata: JSON.stringify({
      photo: { name: '@marc_studio', link: 'https://instagram.com/marc_studio' },
      makeup: { name: '@sophie_look', link: 'https://instagram.com/sophie_look' },
      location: { name: 'Nice, Riviera', lat: 43.7102, lng: 7.2620 }
    })
  },
];

modelImages.forEach(img => {
  assetStmt.run(img.type, img.url, img.title, img.date, img.photographer, img.makeup, img.location, img.grid_class, null, img.metadata);
});

// Seed Services
const serviceStmt = db.prepare(`
  INSERT INTO services (mode, title, description, icon_name, benefits, stat_label, stat_value)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

serviceStmt.run('model', 'Fashion Model', 'Chụp lookbook, campaign, runway chuyên nghiệp với phong cách đa dạng.', 'Camera', JSON.stringify(['Lookbook', 'Campaign', 'Runway']), 'Đã thực hiện', '50+ Brand');
serviceStmt.run('ba', 'Business Analysis', 'Khảo sát yêu cầu, tài liệu hóa (SRS, BRD), làm cầu nối giữa Business và Tech.', 'ClipboardList', JSON.stringify(['SRS/BRD', 'SQL', 'Agile']), 'Kinh nghiệm', '10+ Dự án');

// Seed Career Milestones
const milestoneStmt = db.prepare(`
  INSERT INTO career_milestones (period, role, company, type, status, description, projects)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

milestoneStmt.run(
  '01/03/2026 - 28/02/2027',
  'Business Analyst',
  'CMC Corporation',
  'Full-time',
  'active',
  'Chịu trách nhiệm phân tích yêu cầu nghiệp vụ, thiết kế giải pháp và điều phối team dev cho các dự án FinTech và AI.',
  JSON.stringify(['AI Search System', 'Core Banking Admin Dashboard'])
);

console.log('Seeding complete');
