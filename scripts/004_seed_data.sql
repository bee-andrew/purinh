-- Pu Rinh - Seed data for demo

-- Categories
insert into public.categories (name, slug) values
  ('Van hoa', 'van-hoa'),
  ('Du lich', 'du-lich'),
  ('Am thuc', 'am-thuc'),
  ('Con nguoi', 'con-nguoi'),
  ('Phong tuc', 'phong-tuc'),
  ('Thien nhien', 'thien-nhien')
on conflict (slug) do nothing;

-- Articles (no author_id since we may not have a user yet)
insert into public.articles (title, slug, excerpt, content, cover_image, published, published_at, category_id) values
(
  'Kham pha ban lang co tren cao nguyen da Dong Van',
  'kham-pha-ban-lang-co-dong-van',
  'Hanh trinh kham pha nhung ban lang co xua nhat tren cao nguyen da Dong Van, noi luu giu nhung net van hoa doc dao cua dong bao dan toc Mong.',
  '## Gioi thieu

Cao nguyen da Dong Van la mot trong nhung vung dat ky vi nhat cua Viet Nam. Noi day khong chi co nhung canh quan thien nhien hung vi ma con la noi sinh song cua nhieu dong bao dan toc thieu so voi nhung ban sac van hoa phong phu.

## Ban lang co

Nhung ngoi nha trinh tuong co hang tram nam tuoi van con nguyen ven, la minh chung cho su ben bi cua con nguoi truoc thien nhien khac nghiet. Moi ngoi nha la mot cong trinh nghe thuat, duoc xay dung tu nhung vien da tai cua vung cao nguyen.

## Van hoa va doi song

Doi song cua nguoi dan noi day van giu nguyen nhung net truyen thong tu bao doi nay. Tu le hoi, phong tuc tap quan cho den nhung mon an truyen thong, tat ca deu mang dam ban sac dan toc.',
  'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200&h=800&fit=crop',
  true,
  now() - interval '2 days',
  (select id from public.categories where slug = 'van-hoa')
),
(
  'Huong dan du lich Sa Pa mua xuan - Trai nghiem khong the bo lo',
  'huong-dan-du-lich-sa-pa-mua-xuan',
  'Mua xuan la thoi diem tuyet voi nhat de kham pha Sa Pa voi nhung thua ruong bac thang xanh muot va hoa dao no ro khap noi.',
  '## Sa Pa mua xuan

Mua xuan o Sa Pa bat dau tu thang 2 va keo dai den thang 4. Day la thoi diem nhung thua ruong bac thang bat dau duoc do nuoc, tao nen nhung tam guong phan chieu bau troi.

## Nhung dia diem khong the bo lo

### Thung lung Muong Hoa
Thung lung Muong Hoa la mot trong nhung dia diem dep nhat Sa Pa. Noi day co nhung thua ruong bac thang tuyet dep va nhung ban lang truyen thong.

### Dinh Fansipan
Duoc menh danh la "Noc nha Dong Duong", dinh Fansipan la diem den ma bat ky ai den Sa Pa deu muon chinh phuc.

## Am thuc
Mon thang co Sa Pa la mon an dac trung ma ban nhat dinh phai thu khi den day.',
  'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200&h=800&fit=crop',
  true,
  now() - interval '5 days',
  (select id from public.categories where slug = 'du-lich')
),
(
  'Mon an truyen thong cua nguoi Thai den o Tay Bac',
  'mon-an-truyen-thong-nguoi-thai-den',
  'Kham pha nhung mon an doc dao va dam da huong vi cua dong bao Thai den vung Tay Bac Viet Nam.',
  '## Am thuc Thai den

Am thuc cua nguoi Thai den la su ket hop tinh te giua cac nguyen lieu tu nhien cua vung cao voi nhung bi quyet nau nuong truyen thong da duoc luu truyen qua nhieu the he.

## Nhung mon dac sac

### Com lam
Com lam la mon an dac trung nhat cua nguoi Thai den. Gao nep duoc nhoi vao ong nua va nuong tren than cui, tao nen huong vi dac biet khong the nham lan.

### Pa pinh top
Ca nuong kieu nguoi Thai - mon an nay su dung ca suoi tuoi, uop voi mac khen va cac loai rau thom rung.

### Nham
Nham la mon an tu thit song (thit lon hoac thit bo) tron voi thao moc va gia vi dac trung.',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=800&fit=crop',
  true,
  now() - interval '1 day',
  (select id from public.categories where slug = 'am-thuc')
),
(
  'Nghe nhan det tho cam cuoi cung cua ban Ta Phin',
  'nghe-nhan-det-tho-cam-ta-phin',
  'Gap go ba Me Thi Sua, nguoi nghe nhan det tho cam cuoi cung cua ban Ta Phin, nguoi da ca doi giu gin nghe truyen thong.',
  '## Nguoi giu lua cho nghe det

Ba Me Thi Sua, 78 tuoi, la mot trong nhung nghe nhan det tho cam cuoi cung cua ban Ta Phin. Ba da bat dau hoc det tu nam 8 tuoi va gan ca cuoc doi minh cho viec giu gin va phat trien nghe truyen thong nay.

## Qua trinh lam nen mot tam tho cam

Moi tam tho cam la ket qua cua hang thang troi lao dong miet mai. Tu viec trong bong, ke soi, nhuom mau tu cac loai cay rung cho den viec det thanh nhung hoa tiet phuc tap, moi cong doan deu doi hoi su kien nhan va ky nang dieu luyen.

## Nguy co mai mot

Gioi tre ngay nay it ai con muon hoc nghe det truyen thong. Ba Sua lo lang rang nghe det tho cam se bi mai mot theo thoi gian.',
  'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&h=800&fit=crop',
  true,
  now() - interval '3 days',
  (select id from public.categories where slug = 'con-nguoi')
),
(
  'Le hoi Gau Tao - Net dep van hoa cua nguoi Mong',
  'le-hoi-gau-tao-nguoi-mong',
  'Le hoi Gau Tao la mot trong nhung le hoi truyen thong quan trong nhat cua dong bao dan toc Mong, duoc to chuc vao mua xuan hang nam.',
  '## Le hoi Gau Tao la gi?

Gau Tao trong tieng Mong co nghia la "choi o ngoai troi" hoac "hoi xuan". Day la le hoi lon nhat trong nam cua nguoi Mong, thuong duoc to chuc vao dau xuan, sau Tet Nguyen Dan.

## Y nghia cua le hoi

Le hoi Gau Tao mang y nghia tam linh sau sac. Day la dip de nguoi dan ta on troi dat, cau cho mua mang boi thu, cuoc song am no. Dong thoi, day cung la co hoi de cac chang trai, co gai giao duyen, tim hieu nhau.

## Cac hoat dong chinh

Le hoi bao gom nhieu hoat dong van hoa dac sac nhu: mua khen, hat dan ca, nem pa pao, keo co, dua ngua, ban cung.',
  'https://images.unsplash.com/photo-1523730205978-59fd1b2965e3?w=1200&h=800&fit=crop',
  true,
  now() - interval '7 days',
  (select id from public.categories where slug = 'phong-tuc')
),
(
  'Ve dep hung vi cua ruong bac thang Mu Cang Chai',
  'ruong-bac-thang-mu-cang-chai',
  'Ruong bac thang Mu Cang Chai duoc UNESCO cong nhan la Di san thien nhien quoc gia, la mot trong nhung canh quan dep nhat Viet Nam.',
  '## Mu Cang Chai - Kiet tac cua thien nhien va con nguoi

Nhung thua ruong bac thang o Mu Cang Chai la ket qua cua hang tram nam lao dong cua dong bao Mong. Tu nhung suon nui doc dung, ho da tao nen nhung cong trinh ky vi, vua la noi canh tac, vua la tac pham nghe thuat.

## Thoi diem dep nhat

Thang 9 va thang 10 la thoi diem dep nhat de ngam ruong bac thang. Luc nay lua chin vang, tao nen mot buc tranh tuyet dep giua nui rung Tay Bac.

## Trai nghiem tai dia phuong

Du khach co the o lai nha dan ban dia, trai nghiem cuoc song thuong nhat, tham gia thu hoach lua va thuong thuc nhung mon an truyen thong.',
  'https://images.unsplash.com/photo-1517315003714-a071486bd9ea?w=1200&h=800&fit=crop',
  true,
  now() - interval '4 days',
  (select id from public.categories where slug = 'thien-nhien')
)
on conflict (slug) do nothing;

-- Videos
insert into public.videos (title, youtube_id, description, published_at) values
(
  'Cao nguyen da Dong Van - Di san dia chat toan cau',
  'dQw4w9WgXcQ',
  'Kham pha ve dep hung vi cua Cao nguyen da Dong Van, mot trong nhung cong vien dia chat toan cau duoc UNESCO cong nhan.',
  now() - interval '10 days'
),
(
  'Nghe thuat det tho cam cua nguoi Mong',
  'dQw4w9WgXcQ',
  'Tim hieu ve quy trinh lam nen nhung tam tho cam tuyet dep cua dong bao dan toc Mong tai Sa Pa.',
  now() - interval '8 days'
),
(
  'Am thuc vung cao - Huong vi nui rung',
  'dQw4w9WgXcQ',
  'Hanh trinh kham pha nhung mon an doc dao cua dong bao cac dan toc thieu so vung Tay Bac.',
  now() - interval '5 days'
),
(
  'Le hoi mua xuan cua nguoi Thai',
  'dQw4w9WgXcQ',
  'Tham gia le hoi truyen thong cua nguoi Thai voi nhung dieu mua, bai hat va phong tuc dac sac.',
  now() - interval '3 days'
)
on conflict do nothing;
