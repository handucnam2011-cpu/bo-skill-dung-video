# Máy dựng kính lỏng

`may/` là phần chung, không chứa gì của riêng bài nào. Mỗi bài chỉ có ba file trong `bai/<TÊN>/`: `video.json`, `canh.js`, `moc-tu.json`. Đồ tạm ở `bai/<TÊN>/_tam/`, xoá được, máy tự làm lại từ clip gốc.

## Lệnh
```
D="python3 .claude/skills/kinh-long/may/dung.py"
$D <TÊN> chuan-bi --clip ~/Downloads/IMG_1234.MOV    # clip thô: chuẩn hoá, lọc giọng, gợi ý cắt rồi DỪNG
$D <TÊN> nghe [1-35,71-101]                          # nghe lại từng mảnh, để sửa "doan" trong video.json
$D <TÊN> chuan-bi                                    # chạy lại sau khi sửa "doan" hoặc moc-tu.json
$D <TÊN> xem 5.3,8.8  hoặc  xem 2:5:0.1              # ảnh ghép → _tam/xem.jpg (--rong, --cot)
$D <TÊN> dung [--doan 2.9-6.1]                       # tiếng, hình, ghép, 720p, bảng khung, soát kỹ thuật
$D <TÊN> giao                                        # xong hẳn: xoá clip chuẩn hoá (--het: xoá cả _tam)
$D bang-ke                                           # vẽ lại bang-ke-vat.jpg sau khi thêm vật
```
- Lần đầu `chuan-bi` tạo `video.json` và `canh.js` mẫu chạy được ngay. Thêm `--doan a-b` ở lần đầu thì chỉ lấy lời từ giây a tới b của bản cắt gợi ý và chạy luôn, không dừng.
- Lọc giọng là bộ lọc nhẹ của ffmpeg. Phòng ồn thì lọc bằng công cụ khác rồi thay `_tam/giong_loc.wav`, giữ đúng độ dài.
- `dung --doan` chụp lại theo khúc 2 giây có chạm vào khoảng đó, phần khác giữ nguyên. Sửa chữ, `canh.js` ở đâu thì phải chụp lại đúng đoạn đó; đổi `doan` hoặc `mat` thì dựng lại cả bài.
- `dung` chạy lâu: chạy nền ngay từ đầu.
- TÊN có dấu `/` được hiểu là đường dẫn thư mục, dùng khi để bài ở chỗ khác.

## video.json
| Ô | Nghĩa |
|---|---|
| `clip` | Đường dẫn clip gốc |
| `ten` | Tên file ra, bỏ trống là lấy tên thư mục. Làm vòng sửa thì đặt `<TÊN>_v2` để giữ bản trước |
| `doan` | `[đầu, cuối, lặng thêm, {"het","tat"}]`, giây của clip chuẩn hoá. `het`: tiếng dừng ở giây khác mà số khung hình không đổi; `tat`: thời gian tắt dần. Dùng khi đuôi chữ bị cụt hoặc còn dính chữ sau |
| `mat.sang`, `mat.net` | Độ sáng 1 là giữ như clip gốc, và làm nét nhẹ. Không chỉnh màu mặt |
| `mat.khung`, `mat.tam` | `tam` là điểm giữ yên khi nền phóng. `khung` `[x,y,rộng,cao]` chỉ dùng cho bố cục thẻ mặt. `"tu-dong"`: máy dò mặt rồi ghi số vào đây, sau đó sửa tay được |
| `mat.bu_lech` | `{"khung ra": [x,y]}` px bù cho đầu lệch ở chỗ nối, tan trong 0,9 giây. `"tu-dong"` như trên. Số máy tự đo thì tự đo lại khi `doan` đổi; số sửa tay (không có `lech_cua`) thì giữ |
| `sua_moc` | `["từ", mốc máy, mốc thật]` khi máy nhận chữ báo sớm (hay gặp sau quãng nghỉ) |
| `chu_da_xem` | Các chỗ lệch chữ đã nghe lại và thấy phụ đề đúng. Chép nguyên khoá máy in ra, ví dụ `"3.9 từng > tần"` |
| `giua` | 1 là mặc định: phần chữ đang hiện luôn cân giữa, trượt dần khi từ mới bật. 0 là tắt cho cả bài, `"cu"` là kiểu trượt nhanh. Từng dòng khai riêng được |
| `tu_cuoi` | 1 là mặc định: từ cuối dòng rõ dưới 0,2 giây thì máy cho hiện cùng từ trước (nếu hai từ sát nhau), rồi cho dòng sau trễ tối đa 2 khung. Vẫn thiếu thì `dung` dừng và in kèm giây. 0 là chỉ báo, không tự chỉnh |
| `tu_cuoi_da_xem` | Các chỗ từ cuối đã xem và chấp nhận, chép từ dòng máy in ra |
| `dong` | Dòng phụ đề, đủ và đúng thứ tự lời. `[]` thì máy tự chia rồi ghi vào |
| `nhac` | `file` tên trong `am-thanh/nhac/`, bỏ trống là không nhạc, `tu` giây bắt đầu, `thap_hon` dB dưới giọng, `ha`: `[[từ, tới, dB]]` hạ thêm |
| `sfx` | `t` giây hoặc `"@cụm từ+0.05"` (`#2` là lần thứ hai), là lúc ĐỈNH tiếng; `file` tên trong `am-thanh/tieng-dong/`, `dai`, `muc` dB so với nền, `vi` chuyển động nhìn thấy. Mỗi file tối đa 2 lần |

Dòng phụ đề: `"để có *sản *phẩm /của +bạn"`. `*` đỏ, `+` đậm lớn, `/` xuống dòng, `@` từ có trong lời nhưng không hiện. Cần hơn thì viết đối tượng:
`{"loi": "...", "y": số, "y2": [y mới, từ giây, tới giây], "giua": 0|1, "het": giây, "cat": 1, "hien_tron": 1, "mat": 0|1}`.
Bỏ `y` thì chữ đứng ở `Y_CHU` = 1225 và có bóng đỡ, nên bỏ. `cat` hết dòng không mờ, `mat` bật tắt bóng đỡ.

`moc-tu.json` do máy nghe, sửa tay được: chữ sai, chữ bị bỏ sót. Đổi `doan` thì máy nghe lại, bản cũ ở `moc-tu.cu.json`.

**So chữ.** `chuan-bi` đối chiếu `moc-tu.json` với một lần nghe khác: từng lát 5,5 giây chồng mép 1,5 giây. Mỗi chỗ lệch in kèm giây và dòng JSON để chép. Phụ đề sai thì sửa `moc-tu.json` (và `dong` nếu đã chia), phụ đề đúng thì ghi khoá vào `chu_da_xem`. Máy còn nghe lại bốn lát hẹp quanh mỗi chỗ và in số lần nghiêng về bên nào. Số đó chỉ là gợi ý. Còn ngờ thì xem dạng sóng ở đúng giây đó, mỗi tiếng là một cụm năng lượng riêng, hoặc hỏi người dùng. Mọi lần nghe cùng sai một chỗ thì phép so này không thấy, nên vẫn phải đọc lại một lượt.

## canh.js
Bắt đầu từ `may/mau/canh.js`. Phải có `ve(t, anh, t0)`, dòng đầu là `nenClip`. Tuỳ chọn `NHANH`, `NHANH_CHI_TAY`, `veTren(c, t)`. Ví dụ bám lời: `vi-du/kinh-long_bam-loi.js` ở thư mục gốc của bộ.

`ve` được gọi nhiều lần cho mỗi khung nên chỉ phụ thuộc `t`: không cộng dồn, không số ngẫu nhiên (dùng `ngau(i,k)`).

### Vật có sẵn (ảnh: `bang-ke-vat.jpg`)
| Hàm | Dùng |
|---|---|
| `nenClip(t,anh,{mo,phong,ban,toi,nhat})` | Cảnh nói tràn khung làm nền, gọi đầu tiên trong `ve`. `mo` 0..1; mặc định mờ 46 px, tối bớt một nửa, nhạt màu 22% |
| `doMo(t,MO)` | Độ mờ nền theo lịch `MO=[[bắt đầu mờ, bắt đầu nét lại],...]`, mỗi lần chuyển 0,36 giây |
| `hien(t,quãng)` | Độ hiện của bộ hình trong một quãng của `MO`: trễ hơn nền lúc vào, tan trước lúc ra |
| `theMat`, `haiMat`, `gocLat`, `quang` | Bố cục phụ: mặt nằm trong thẻ kính, có thể lật sang điện thoại |
| `dienThoai(t,x,y,sx,sy,goc,hien,{than,man})` | Điện thoại 600×1200. `man:{tu,den,moc}`, màn thành hình đúng lúc `moc`. Màn: `'template'`, `'congcu'`, `'nentang'`, `widgetTrongMay(t)`, hoặc mảng mảnh `{x,y,w,h,r,mau,sang,ve}` |
| `widget(n,t,i,{x,y,s,vao,bat,xong,k,a,mau,dang,hinh})` | Chín widget đo giờ, `i` 0–8. `vao` chạm chỗ, `bat` được nói tới, `xong` mờ xám |
| `thongBao(n,t,{x,y,toi,co,x2,y2})` | Thẻ báo nhận tiền, không có số; `co` là lúc co thành dấu đã nhận |
| `theNguoi(n,t,i,{x,y,s,sang,nhan,mau})` | 26 người khác nhau. `nhan` là lúc sản phẩm vào tay, từ đó ở lại. `choTay(i)` cho chỗ bay tới |
| `theVe(n,t,{x,y,w,h,mau,s,vao,ve})` | Thẻ kính tự chọn cỡ, phần trong là hàm vẽ: `veBieuDo`, `veSoCai`, `veNha`, `veRoi(go)` (búi dây gỡ thẳng), `veBinhLuan`, `veMayBay` |
| `theDo(n,t,i,{x,y,s,vao,rot})`, `manKho(sau)` | Bảy món đồ (áo, quần, túi, giày, mũ); màn quản lý kho cho `dienThoai`. `kinhChan(n,t,{x,y,h,a,cham})` tấm kính chắn (ở `vat-do.js`) |
| `theNghe(n,t,i,{x,y,s,vao,bat,k,a,mau,rot,toi,sang,tu})` | Mười một thẻ nghề, `i` 0–10, mỗi thẻ một cỡ. `XEP7` xếp khít thẻ 0–6 trong khung 860×400, `XEP11` cả bộ trong 860×840 |
| `quay(t,{x,y,w,h,a})` rồi `cuaCuon(t,{x,y,w,h,k,ngay,a})` | Quầy và cửa cuốn. Gọi `quay`, vẽ thẻ, rồi `cuaCuon` đè lên. `k` kéo xuống tới đâu, `ngay` 0..1 mặt trời đi hết giờ làm thì thành trăng |
| `khoiGop(n,t,{x,y,s,k,a,rot})` | Khối đỏ, các lớp nghề ép lại (`k` 0→1) |
| `sanPham(t,'web'\|'khoahoc',{x,y,s,vao,tu:[x,y,s],goc,nguoi,mauTu})` | Cửa sổ web 900×620, khung học 480×650. `tu` là chỗ nở ra, `nguoi` số người trong `DS`. Tự vẽ, không vào `nhom()` |
| `sach(t,{x,y,s,vao,tu,mo,goc})` | Sách 400×560, bìa mở quanh gáy, `mo` 0..1 |
| `spAnh` | Biểu tượng sản phẩm để bay: `ve2(()=>tai(x,y,s,s,0,1,()=>L1.drawImage(spAnh,-40,-40,80,80)))` |

`n = nhom()` gom vật vào một lượt vẽ, xong gọi `n.ve({t})`. Trong một nhóm, `k` lớn hơn 30 thì các khối kính dính vào nhau như giọt nước; mặc định không dính.

**Vật mới:** `n.them({x,y,w,h,r,mau:M.lam,a:1,sang:1}, ()=>tai(x,y,s,s,0,1,()=>{...}))`. `w`, `h` là NỬA cỡ. Phần trong vẽ bằng canvas `L1`, gốc toạ độ ở tâm vật. Dùng tốt thì chuyển vào `may/vat.js` (hoặc `hinh.js` nếu là hình phẳng), thêm một trang vào `TRANG` trong `may/bang-ke/canh.js`, chạy `dung.py bang-ke`.
- Từ ba vật trở lên thì mở file mới. Mẫu: `may/vat-nghe.js`, nhớ xuất tên trong `thu-vien.js`.
- Bút vẽ xuất từ `hinh.js`: `x` canvas, `o` tròn, `r` ô bo góc, `n` nét thẳng, `v` cung, `p` đường SVG, `W(độ mờ)` trắng.
- `k` truyền vào hàm vẽ là tuyến tính 0..1. Muốn có gia tốc thì tự bọc `E.io(k)` bên trong.
- Vật nhiều lớp: gọi `may.kinh([...],{lat,t})` rồi `ve2(()=>{...},lat)`, lặp từ lớp dưới lên lớp trên. Lớp gọi sau bẻ cong lớp gọi trước.
- Phối cảnh: `lat=[x, y, góc, 3200]`, mọi lớp của vật dùng cùng một `lat`. Góc quay quanh trục đứng tại `x`: để `x` ở tâm thì xoay tại chỗ, để ở mép thì mở quanh mép (bìa trong `sach`).
- Kính thu dưới cỡ 0,4 bị viền nuốt hết ruột: để `sang` khoảng 0,45 và `n.ve({t,be:9,am:10})`.

### Số đo bố cục
Vật bay vào không được cắt ngang dòng chữ đang hiện: chọn hướng `tu` ở phía không có chữ.

| Chỗ | y |
|---|---|
| Hình lúc nền mờ | 100–1130, tâm ~620, rộng tới 960 |
| Chữ | 1225, dòng hai tự xuống dưới |
| Hàng vật nhỏ lúc kết | tâm 1420, cỡ ~0,35, x 320–870 |
| Bỏ trống | dưới 1536 và 12% bên phải, riêng với chữ |

### Chuyển động
| Hàm | Dùng |
|---|---|
| `moc('cụm từ', lần)` | Giây từ đó bật ra. Không có trong lời thì báo lỗi ngay. Dùng thay cho gõ số |
| `duong(t,[[giây,giá trị,'io'],...])` | Đường nhiều mốc, giá trị là số hoặc mảng. Kiểu: `io` mặc định, `io5`, `ra`, `vao`, `thang`, `nay` |
| `E.nay(doan(t,a,b))` | Vào nhanh, quá đà nhẹ rồi về |
| `rung(t,t0,biên,tần số,tắt)` | Dư chấn sau cú chạm |
| `tron(a,b,p)`, `kep`, `lc(màu,màu,p)`, `ngau(i,k)` | Trộn, chặn, trộn màu, lệch cố định −1..1 |

Điểm chạm rơi đúng từ: chuyển động kết thúc ở `moc(...)`, không bắt đầu ở đó.

## Nhoè chuyển động
Máy vẽ `ve` ở hai mép màn trập và so vị trí mọi vật. Có vật đi quá 3 px, hoặc có vật vừa hiện hay vừa mất, thì chụp 16 mẫu; còn lại 3 mẫu. Không phải khai danh sách. Chỉ thêm `export const NHANH=[[a,b]]` khi thấy bóng chồng: máy không thấy được thứ chỉ đổi bên trong một ảnh vẽ sẵn, hoặc chỉ đổi độ sáng.

## Lỗi hay gặp
- **"đang chờ X mà gặp Y"**: dòng phụ đề lệch lời. Máy nghe sai thì sửa `moc-tu.json`; lời thừa thì thêm từ đó với `@`.
- **Vật hiện trên mặt còn nét**: độ hiện của vật phải nhân với `hien(t, quãng)` của đúng quãng mờ đó, và vật không có đường bay riêng nào vượt ra ngoài quãng.
- **Hở mép nền khi bù lệch đầu**: `nenClip` tự chặn ở mép clip. Nền bị khựng lúc đó thì tăng `phong` lên ~1,14.
- **Hình biến mất một khung**: hai đoạn `if(t<a)`, `if(t>b)` hở nhau. Cho chồng 0,1 giây.
- **Nền đè lên vật**: thứ gọi sau vẽ đè lên thứ gọi trước. Gọi `nenClip` đầu tiên.
- **Sản phẩm lơ lửng**: điểm bay tới phải là `choTay(i)` cộng tâm thẻ.
- **Đầu giật ở chỗ nối**: xem `bu_lech` của khung đó. Máy lấy theo mũi nên lúc đầu quay nghiêng thì sai, sửa tay.
- **Ổ dưới 8 GiB**: máy dừng trước khi chụp. `_tam` của bài đã xong thì xoá.
- Chỉ dựng một bài một lúc: chụp dùng chung bộ xử lý hình của máy.
