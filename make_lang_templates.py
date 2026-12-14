#!/usr/bin/env python3
"""Generate localized templates from index-en.html for id/es/pt/th/zh/tw/vi/fr/de.
UI strings are hand-localized; recipe data files recipes-<code>.json are separate.
"""
import re, json, os
BASE=os.path.expanduser('~/workspace/suyenini-deploy')
LANGUAGES_JS="""  var LANGUAGES=[
    {code:'ko',label:'한국어',href:'./',shop:'coupang'},
    {code:'en',label:'English',href:'en.html'},
    {code:'id',label:'Bahasa Indonesia',href:'id.html'},
    {code:'es',label:'Español',href:'es.html'},
    {code:'pt',label:'Português',href:'pt.html'},
    {code:'th',label:'ไทย',href:'th.html'},
    {code:'zh',label:'简体中文',href:'zh.html'},
    {code:'jp',label:'日本語',href:'jp.html',shop:'qoo10'},
    {code:'tw',label:'繁體中文',href:'tw.html'},
    {code:'vi',label:'Tiếng Việt',href:'vi.html'},
    {code:'fr',label:'Français',href:'fr.html'},
    {code:'de',label:'Deutsch',href:'de.html'}
  ];"""

# keys order for UI dict values
KEYS=['title','desc','lede_pre','recipes','lede_post','placeholder','search_aria','clear_search','hint','pick','favorites','shopping','clear_filters','src','disclosure','browse_year','go_search','open_cart','all','grp_meat','grp_veg','grp_more','see_all','show_fewer','serving_size','choose_servings','servings','original','serv_note','how','watch_reel','copy_ing','copy_inst','saved','save','add_cart','detail_empty','shop_amazon','ingredients','instructions','no_match','no_saved_long','try_another','show_more','recipes_left','copied','could_not_copy','divided','what_eat','random_sub','pick_again','see_recipe','close','no_pick','no_saved','shopping_list','nothing_yet','screenshot','share','clear_list','remove','tap_amazon','list_cleared','saved_fav','removed_fav','added_cart','language','about','tbsp_eq','shop_list_title']
UI={
'id':['Pencari Resep Suyeonine — 882 Resep Keluarga Korea','882 resep keluarga Korea dari Suyeonine sejak 2023.11.23. Cari berdasarkan nama hidangan atau bahan.','Resep keluarga Korea dari Suyeonine sejak 2023.11.23 — ','resep','. Cari berdasarkan nama hidangan atau bahan.','mis. bebek, kentang daun bawang, sotbap','Cari berdasarkan nama hidangan atau bahan','Hapus pencarian','Pisahkan bahan dengan spasi untuk menemukan resep yang memakai semuanya.','🎲 Pilih menu','♥ Favorit','🛒 Belanja','Hapus semua filter','Resep rumahan dari Suyeonine, keluarga Korea berenam, dikumpulkan sejak 2023.11.23. Setiap kartu terhubung ke reel Instagram aslinya.','Sebagai Amazon Associate, kami memperoleh penghasilan dari pembelian yang memenuhi syarat.','Lihat berdasarkan tahun','Ke pencarian','Buka daftar belanja','Semua','Daging & makanan laut','Sayuran','Lainnya','Lihat semua bahan (','Tampilkan lebih sedikit bahan','Ukuran porsi','Pilih porsi','porsi','asli','Jumlah asli untuk keluarga kami yang berenam. Jumlah bahan dan petunjuk untuk 2, 3, atau 4 porsi dibagi begitu saja dari aslinya, jadi gunakan sebagai panduan dan bumbui sesuai selera. 1 sdm = 15 ml.','Cara membuat','Tonton reel Instagram','Salin bahan','Salin petunjuk','♥ Tersimpan','♡ Simpan','Tambah ke daftar belanja','Lihat postingan Instagram aslinya untuk bahan dan petunjuknya.','🛒 Belanja bahan Korea di Amazon','Bahan','Petunjuk','Tidak ada resep yang cocok','Belum ada resep tersimpan. Buka resep dan ketuk hati.','Coba nama atau bahan lain, atau hapus salah satu filter bahan.','Tampilkan lagi','resep tersisa','tersalin','Tidak bisa menyalin',', dibagi dari asli 6 porsi sebagai panduan. 1 sdm = 15 ml','Makan apa hari ini?','Pilihan acak dari filter Anda saat ini.','Pilih lagi','Lihat resep ini','Tutup','Tidak ada resep untuk dipilih. Hapus beberapa filter.','Belum ada resep tersimpan','Daftar belanja','Belum ada apa-apa. Buka resep dan ketuk “Tambah ke daftar belanja”.','Tangkapan layar, atau kirim dengan tombol bagikan.','Bagikan','Bersihkan daftar','Hapus','Ketuk Amazon di samping bahan untuk membelinya. Sebagai Amazon Associate, kami memperoleh penghasilan dari pembelian yang memenuhi syarat.','Daftar belanja dibersihkan','Disimpan ke favorit','Dihapus dari favorit','Ditambahkan ke daftar belanja (','🌐 Bahasa','sekitar','1 sdm = 15 ml','Daftar belanja Suyeonine'],
'es':['Buscador de recetas Suyeonine — 882 recetas familiares coreanas','882 recetas familiares coreanas de Suyeonine desde el 2023.11.23. Busca por plato o ingrediente.','Recetas familiares coreanas de Suyeonine desde el 2023.11.23 — ','recetas','. Busca por nombre del plato o ingrediente.','ej. pato, patata cebolleta, sotbap','Buscar por nombre del plato o ingrediente','Borrar búsqueda','Separa los ingredientes con espacios para encontrar recetas que los usen todos.','🎲 Elegir menú','♥ Favoritos','🛒 Compras','Borrar todos los filtros','Recetas caseras de Suyeonine, una familia coreana de seis, recopiladas desde el 2023.11.23. Cada tarjeta enlaza al reel original de Instagram.','Como afiliados de Amazon, ganamos con las compras que cumplen los requisitos.','Ver por año','Ir a buscar','Abrir lista de compras','Todo','Carne y mariscos','Verduras','Más','Ver todos los ingredientes (','Mostrar menos ingredientes','Tamaño de la porción','Elegir porciones','porciones','original','Las cantidades originales son para nuestra familia de seis. Las cantidades de ingredientes e instrucciones para 2, 3 o 4 porciones se dividen simplemente del original, así que úsalas como guía y sazona al gusto. 1 cda. = 15 ml.','Cómo prepararlo','Ver el reel de Instagram','Copiar ingredientes','Copiar instrucciones','♥ Guardado','♡ Guardar','Añadir a la lista de compras','Consulta la publicación original de Instagram para ver los ingredientes y las instrucciones.','🛒 Comprar ingredientes coreanos en Amazon','Ingredientes','Instrucciones','No hay recetas coincidentes','Aún no hay recetas guardadas. Abre una receta y toca el corazón.','Prueba otro nombre o ingrediente, o borra uno de los filtros de ingredientes.','Mostrar más','recetas restantes','copiado','No se pudo copiar',', dividido del original de 6 porciones como guía. 1 cda. = 15 ml','¿Qué comemos hoy?','Una elección al azar de tus filtros actuales.','Elegir otra vez','Ver esta receta','Cerrar','No hay recetas para elegir. Borra algunos filtros.','Aún no hay recetas guardadas','Lista de compras','Aún no hay nada. Abre una receta y toca «Añadir a la lista de compras».','Haz una captura o envíala con el botón de compartir.','Compartir','Vaciar lista','Quitar','Toca Amazon junto a un ingrediente para comprarlo. Como afiliados de Amazon, ganamos con las compras que cumplen los requisitos.','Lista de compras vaciada','Guardado en favoritos','Eliminado de favoritos','Añadido a la lista de compras (','🌐 Idioma','aprox.','1 cda. = 15 ml','Lista de compras Suyeonine'],
'pt':['Buscador de receitas Suyeonine — 882 receitas familiares coreanas','882 receitas familiares coreanas da Suyeonine desde 2023.11.23. Pesquise por prato ou ingrediente.','Receitas familiares coreanas da Suyeonine desde 2023.11.23 — ','receitas','. Pesquise pelo nome do prato ou ingrediente.','ex. pato, batata cebolinha, sotbap','Pesquisar pelo nome do prato ou ingrediente','Limpar pesquisa','Separe os ingredientes com espaços para encontrar receitas que usam todos eles.','🎲 Escolher menu','♥ Favoritos','🛒 Compras','Limpar todos os filtros','Receitas caseiras da Suyeonine, uma família coreana de seis pessoas, reunidas desde 2023.11.23. Cada cartão liga ao reel original do Instagram.','Como associados da Amazon, ganhamos com compras qualificadas.','Ver por ano','Ir para a pesquisa','Abrir lista de compras','Tudo','Carne e frutos do mar','Legumes','Mais','Ver todos os ingredientes (','Mostrar menos ingredientes','Tamanho da porção','Escolher porções','porções','original','As quantidades originais servem a nossa família de seis. As quantidades de ingredientes e instruções para 2, 3 ou 4 porções são simplesmente divididas do original, por isso use como guia e tempere a gosto. 1 colher de sopa = 15 ml.','Como fazer','Ver o reel do Instagram','Copiar ingredientes','Copiar instruções','♥ Guardado','♡ Guardar','Adicionar à lista de compras','Veja a publicação original do Instagram para os ingredientes e instruções.','🛒 Comprar ingredientes coreanos na Amazon','Ingredientes','Instruções','Nenhuma receita correspondente','Ainda não há receitas guardadas. Abra uma receita e toque no coração.','Experimente outro nome ou ingrediente, ou limpe um dos filtros de ingredientes.','Mostrar mais','receitas restantes','copiado','Não foi possível copiar',', dividido do original de 6 porções como guia. 1 colher de sopa = 15 ml','O que comemos hoje?','Uma escolha aleatória dos seus filtros atuais.','Escolher novamente','Ver esta receita','Fechar','Não há receitas para escolher. Limpe alguns filtros.','Ainda não há receitas guardadas','Lista de compras','Ainda não há nada. Abra uma receita e toque em “Adicionar à lista de compras”.','Faça uma captura de tela ou envie com o botão de partilhar.','Partilhar','Limpar lista','Remover','Toque em Amazon junto a um ingrediente para comprá-lo. Como associados da Amazon, ganhamos com compras qualificadas.','Lista de compras limpa','Guardado nos favoritos','Removido dos favoritos','Adicionado à lista de compras (','🌐 Idioma','cerca de','1 colher de sopa = 15 ml','Lista de compras Suyeonine'],
'th':['ค้นหาสูตรอาหาร Suyeonine — สูตรอาหารครอบครัวเกาหลี 882 สูตร','สูตรอาหารครอบครัวเกาหลี 882 สูตรจาก Suyeonine ตั้งแต่ 2023.11.23 ค้นหาตามชื่ออาหารหรือวัตถุดิบ','สูตรอาหารครอบครัวเกาหลีจาก Suyeonine ตั้งแต่ 2023.11.23 — ','สูตร','. ค้นหาตามชื่ออาหารหรือวัตถุดิบ','เช่น เป็ด มันฝรั่งต้นหอม ซดบับ','ค้นหาตามชื่ออาหารหรือวัตถุดิบ','ล้างการค้นหา','แยกวัตถุดิบด้วยช่องว่างเพื่อค้นหาสูตรที่ใช้วัตถุดิบทั้งหมด','🎲 เลือกเมนู','♥ รายการโปรด','🛒 ช้อปปิ้ง','ล้างตัวกรองทั้งหมด','สูตรอาหารทำเองจาก Suyeonine ครอบครัวเกาหลีหกคน รวบรวมตั้งแต่ 2023.11.23 การ์ดแต่ละใบลิงก์ไปยังรีล Instagram ต้นฉบับ','ในฐานะ Amazon Associate เราได้รับรายได้จากการซื้อที่เข้าเงื่อนไข','ดูตามปี','ไปค้นหา','เปิดรายการช้อปปิ้ง','ทั้งหมด','เนื้อและอาหารทะเล','ผัก','เพิ่มเติม','ดูวัตถุดิบทั้งหมด (','แสดงวัตถุดิบน้อยลง','ขนาดเสิร์ฟ','เลือกจำนวนเสิร์ฟ','เสิร์ฟ','ต้นฉบับ','ปริมาณต้นฉบับสำหรับครอบครัวหกคนของเรา ปริมาณวัตถุดิบและวิธีทำสำหรับ 2, 3 หรือ 4 เสิร์ฟแบ่งจากต้นฉบับอย่างง่าย ใช้เป็นแนวทางและปรุงรสตามชอบ 1 ช้อนโต๊ะ = 15 มล.','วิธีทำ','ดูรีล Instagram','คัดลอกวัตถุดิบ','คัดลอกวิธีทำ','♥ บันทึกแล้ว','♡ บันทึก','เพิ่มในรายการช้อปปิ้ง','โปรดดูโพสต์ Instagram ต้นฉบับสำหรับวัตถุดิบและวิธีทำ','🛒 ซื้อวัตถุดิบเกาหลีที่ Amazon','วัตถุดิบ','วิธีทำ','ไม่มีสูตรที่ตรงกัน','ยังไม่มีสูตรที่บันทึก เปิดสูตรแล้วแตะหัวใจ','ลองชื่อหรือวัตถุดิบอื่น หรือล้างตัวกรองวัตถุดิบหนึ่งตัว','แสดงเพิ่ม','สูตรที่เหลือ','คัดลอกแล้ว','คัดลอกไม่ได้',', แบ่งจากต้นฉบับ 6 เสิร์ฟเป็นแนวทาง 1 ช้อนโต๊ะ = 15 มล.','วันนี้กินอะไรดี?','สุ่มจากตัวกรองปัจจุบันของคุณ','เลือกอีกครั้ง','ดูสูตรนี้','ปิด','ไม่มีสูตรให้เลือก ล้างตัวกรองบางตัว','ยังไม่มีสูตรที่บันทึก','รายการช้อปปิ้ง','ยังไม่มีอะไร เปิดสูตรแล้วแตะ “เพิ่มในรายการช้อปปิ้ง”','แคปหน้าจอหรือส่งด้วยปุ่มแชร์','แชร์','ล้างรายการ','ลบ','แตะ Amazon ข้างวัตถุดิบเพื่อซื้อ ในฐานะ Amazon Associate เราได้รับรายได้จากการซื้อที่เข้าเงื่อนไข','ล้างรายการช้อปปิ้งแล้ว','บันทึกในรายการโปรดแล้ว','ลบออกจากรายการโปรดแล้ว','เพิ่มในรายการช้อปปิ้งแล้ว (','🌐 ภาษา','ประมาณ','1 ช้อนโต๊ะ = 15 มล.','รายการช้อปปิ้ง Suyeonine'],
'zh':['Suyeonine 食谱搜索 — 882 道韩国家庭食谱','Suyeonine 自 2023.11.23 以来的 882 道韩国家庭食谱。按菜名或食材搜索。','Suyeonine 自 2023.11.23 以来的韩国家庭食谱 — ','道食谱','。按菜名或食材搜索。','例如：鸭子、土豆大葱、石锅饭','按菜名或食材搜索','清除搜索','用空格分隔食材，查找同时使用这些食材的食谱。','🎲 选菜单','♥ 收藏','🛒 购物','清除所有筛选','Suyeonine 六口之家的家常食谱，自 2023.11.23 收集。每张卡片链接到 Instagram 原始短视频。','作为 Amazon Associate，我们从符合条件的购买中获得收益。','按年份浏览','去搜索','打开购物清单','全部','肉类和海鲜','蔬菜','更多','查看所有食材（','显示更少食材','份量','选择份数','份','原版','原版用量是我们六口之家的量。2、3 或 4 份的食材和做法用量只是从原版简单除算，仅供参考，请按口味调味。1 汤匙 = 15 毫升。','做法','观看 Instagram 短视频','复制食材','复制做法','♥ 已收藏','♡ 收藏','加入购物清单','请查看 Instagram 原帖了解食材和做法。','🛒 在 Amazon 购买韩国食材','食材','做法','没有匹配的食谱','还没有收藏的食谱。打开一道食谱并点爱心。','试试其他名称或食材，或清除一个食材筛选。','显示更多','道食谱剩余','已复制','无法复制','，由 6 份原版除算，仅供参考。1 汤匙 = 15 毫升','今天吃什么？','从当前筛选中随机挑选。','再选一次','查看这道食谱','关闭','没有可挑选的食谱。清除一些筛选。','还没有收藏的食谱','购物清单','这里还没有内容。打开一道食谱并点“加入购物清单”。','截图保存，或用分享按钮发送。','分享','清空清单','移除','点食材旁的 Amazon 购买。作为 Amazon Associate，我们从符合条件的购买中获得收益。','购物清单已清空','已加入收藏','已从收藏移除','已加入购物清单（','🌐 语言','约','1 汤匙 = 15 毫升','Suyeonine 购物清单'],
}
UI['tw']=['Suyeonine 食譜搜尋 — 882 道韓國家庭食譜','Suyeonine 自 2023.11.23 以來的 882 道韓國家庭食譜。依菜名或食材搜尋。','Suyeonine 自 2023.11.23 以來的韓國家庭食譜 — ','道食譜','。依菜名或食材搜尋。','例如：鴨子、馬鈴薯大蔥、石鍋飯','依菜名或食材搜尋','清除搜尋','用空格分隔食材，尋找同時使用這些食材的食譜。','🎲 選菜單','♥ 收藏','🛒 購物','清除所有篩選','Suyeonine 六口之家的家常食譜，自 2023.11.23 收集。每張卡片連結到 Instagram 原始短片。','作為 Amazon Associate，我們從符合條件的購買中獲得收益。','依年份瀏覽','去搜尋','開啟購物清單','全部','肉類和海鮮','蔬菜','更多','查看所有食材（','顯示更少食材','份量','選擇份數','份','原版','原版用量是我們六口之家的量。2、3 或 4 份的食材和做法用量只是從原版簡單除算，僅供參考，請依口味調味。1 湯匙 = 15 毫升。','做法','觀看 Instagram 短片','複製食材','複製做法','♥ 已收藏','♡ 收藏','加入購物清單','請查看 Instagram 原帖了解食材和做法。','🛒 在 Amazon 購買韓國食材','食材','做法','沒有符合的食譜','還沒有收藏的食譜。開啟一道食譜並點愛心。','試試其他名稱或食材，或清除一個食材篩選。','顯示更多','道食譜剩餘','已複製','無法複製','，由 6 份原版除算，僅供參考。1 湯匙 = 15 毫升','今天吃什麼？','從目前篩選中隨機挑選。','再選一次','查看這道食譜','關閉','沒有可挑選的食譜。清除一些篩選。','還沒有收藏的食譜','購物清單','這裡還沒有內容。開啟一道食譜並點「加入購物清單」。','截圖保存，或用分享按鈕傳送。','分享','清空清單','移除','點食材旁的 Amazon 購買。作為 Amazon Associate，我們從符合條件的購買中獲得收益。','購物清單已清空','已加入收藏','已從收藏移除','已加入購物清單（','🌐 語言','約','1 湯匙 = 15 毫升','Suyeonine 購物清單']
UI['vi']=['Tìm công thức Suyeonine — 882 công thức gia đình Hàn Quốc','882 công thức gia đình Hàn Quốc của Suyeonine từ 2023.11.23. Tìm theo tên món hoặc nguyên liệu.','Công thức gia đình Hàn Quốc của Suyeonine từ 2023.11.23 — ','công thức','. Tìm theo tên món hoặc nguyên liệu.','ví dụ: vịt, khoai tây hành lá, sotbap','Tìm theo tên món hoặc nguyên liệu','Xóa tìm kiếm','Ngăn cách nguyên liệu bằng khoảng trắng để tìm công thức dùng tất cả.','🎲 Chọn món','♥ Yêu thích','🛒 Mua sắm','Xóa mọi bộ lọc','Công thức nhà làm của Suyeonine, gia đình Hàn Quốc sáu người, sưu tầm từ 2023.11.23. Mỗi thẻ liên kết tới reel Instagram gốc.','Là Amazon Associate, chúng tôi nhận thu nhập từ các giao dịch mua đủ điều kiện.','Xem theo năm','Đi tìm kiếm','Mở danh sách mua sắm','Tất cả','Thịt & hải sản','Rau củ','Thêm','Xem mọi nguyên liệu (','Hiển thị ít nguyên liệu hơn','Khẩu phần','Chọn khẩu phần','khẩu phần','gốc','Lượng gốc cho gia đình sáu người của chúng tôi. Lượng nguyên liệu và cách làm cho 2, 3 hoặc 4 khẩu phần chỉ chia đơn giản từ bản gốc, hãy dùng làm tham khảo và nêm theo khẩu vị. 1 muỗng canh = 15 ml.','Cách làm','Xem reel Instagram','Sao chép nguyên liệu','Sao chép cách làm','♥ Đã lưu','♡ Lưu','Thêm vào danh sách mua sắm','Hãy xem bài Instagram gốc để biết nguyên liệu và cách làm.','🛒 Mua nguyên liệu Hàn Quốc trên Amazon','Nguyên liệu','Cách làm','Không có công thức phù hợp','Chưa có công thức đã lưu. Mở một công thức và chạm vào trái tim.','Thử tên hoặc nguyên liệu khác, hoặc xóa một bộ lọc nguyên liệu.','Hiển thị thêm','công thức còn lại','đã sao chép','Không thể sao chép',', chia từ bản gốc 6 khẩu phần làm tham khảo. 1 muỗng canh = 15 ml','Hôm nay ăn gì?','Chọn ngẫu nhiên từ bộ lọc hiện tại.','Chọn lại','Xem công thức này','Đóng','Không có công thức để chọn. Xóa một số bộ lọc.','Chưa có công thức đã lưu','Danh sách mua sắm','Chưa có gì. Mở một công thức và chạm “Thêm vào danh sách mua sắm”.','Chụp màn hình hoặc gửi bằng nút chia sẻ.','Chia sẻ','Xóa danh sách','Xóa','Chạm Amazon cạnh nguyên liệu để mua. Là Amazon Associate, chúng tôi nhận thu nhập từ các giao dịch mua đủ điều kiện.','Đã xóa danh sách mua sắm','Đã lưu vào yêu thích','Đã xóa khỏi yêu thích','Đã thêm vào danh sách mua sắm (','🌐 Ngôn ngữ','khoảng','1 muỗng canh = 15 ml','Danh sách mua sắm Suyeonine']
UI['fr']=['Recherche de recettes Suyeonine — 882 recettes familiales coréennes','882 recettes familiales coréennes de Suyeonine depuis le 2023.11.23. Recherchez par plat ou ingrédient.','Recettes familiales coréennes de Suyeonine depuis le 2023.11.23 — ','recettes','. Recherchez par nom de plat ou ingrédient.','ex. canard, pomme de terre oignon vert, sotbap','Rechercher par nom de plat ou ingrédient','Effacer la recherche','Séparez les ingrédients par des espaces pour trouver les recettes qui les utilisent tous.','🎲 Choisir un menu','♥ Favoris','🛒 Courses','Effacer tous les filtres','Recettes maison de Suyeonine, une famille coréenne de six, collectées depuis le 2023.11.23. Chaque carte renvoie au reel Instagram original.','En tant qu’associés Amazon, nous gagnons sur les achats éligibles.','Parcourir par année','Aller à la recherche','Ouvrir la liste de courses','Tout','Viande et fruits de mer','Légumes','Plus','Voir tous les ingrédients (','Afficher moins d’ingrédients','Portion','Choisir les portions','portions','original','Les quantités originales nourrissent notre famille de six. Les quantités d’ingrédients et d’instructions pour 2, 3 ou 4 portions sont simplement divisées de l’original, servez-vous-en comme guide et assaisonnez à votre goût. 1 c. à soupe = 15 ml.','Préparation','Regarder le reel Instagram','Copier les ingrédients','Copier les instructions','♥ Enregistré','♡ Enregistrer','Ajouter à la liste de courses','Consultez la publication Instagram originale pour les ingrédients et les instructions.','🛒 Acheter des ingrédients coréens sur Amazon','Ingrédients','Instructions','Aucune recette correspondante','Aucune recette enregistrée. Ouvrez une recette et touchez le cœur.','Essayez un autre nom ou ingrédient, ou effacez un filtre d’ingrédient.','Afficher plus','recettes restantes','copié','Copie impossible',', divisé de l’original de 6 portions à titre indicatif. 1 c. à soupe = 15 ml','Que mange-t-on aujourd’hui ?','Un choix aléatoire parmi vos filtres actuels.','Choisir à nouveau','Voir cette recette','Fermer','Aucune recette à choisir. Effacez quelques filtres.','Aucune recette enregistrée','Liste de courses','Rien pour le moment. Ouvrez une recette et touchez « Ajouter à la liste de courses ».','Faites une capture ou envoyez-la avec le bouton de partage.','Partager','Vider la liste','Retirer','Touchez Amazon à côté d’un ingrédient pour l’acheter. En tant qu’associés Amazon, nous gagnons sur les achats éligibles.','Liste de courses vidée','Enregistré dans les favoris','Retiré des favoris','Ajouté à la liste de courses (','🌐 Langue','environ','1 c. à soupe = 15 ml','Liste de courses Suyeonine']
UI['de']=['Suyeonine Rezeptsuche — 882 koreanische Familienrezepte','882 koreanische Familienrezepte von Suyeonine seit 2023.11.23. Suche nach Gericht oder Zutat.','Koreanische Familienrezepte von Suyeonine seit 2023.11.23 — ','Rezepte','. Suche nach Gerichtname oder Zutat.','z. B. Ente, Kartoffel Frühlingszwiebel, Sotbap','Nach Gerichtname oder Zutat suchen','Suche löschen','Trenne Zutaten mit Leerzeichen, um Rezepte zu finden, die alle verwenden.','🎲 Menü wählen','♥ Favoriten','🛒 Einkaufen','Alle Filter löschen','Hausrezepte von Suyeonine, einer sechsköpfigen koreanischen Familie, gesammelt seit 2023.11.23. Jede Karte verlinkt zum originalen Instagram-Reel.','Als Amazon-Partner verdienen wir an qualifizierten Käufen.','Nach Jahr stöbern','Zur Suche','Einkaufsliste öffnen','Alle','Fleisch & Meeresfrüchte','Gemüse','Mehr','Alle Zutaten ansehen (','Weniger Zutaten anzeigen','Portionsgröße','Portionen wählen','Portionen','Original','Die originalen Mengen sind für unsere sechsköpfige Familie. Zutaten- und Anleitungsmengen für 2, 3 oder 4 Portionen sind einfach vom Original geteilt, nutze sie als Orientierung und würze nach Geschmack. 1 EL = 15 ml.','Zubereitung','Instagram-Reel ansehen','Zutaten kopieren','Anleitung kopieren','♥ Gespeichert','♡ Speichern','Zur Einkaufsliste hinzufügen','Siehe den originalen Instagram-Beitrag für Zutaten und Anleitung.','🛒 Koreanische Zutaten bei Amazon kaufen','Zutaten','Anleitung','Keine passenden Rezepte','Noch keine gespeicherten Rezepte. Öffne ein Rezept und tippe auf das Herz.','Versuche einen anderen Namen oder eine andere Zutat oder lösche einen Zutatenfilter.','Mehr anzeigen','Rezepte übrig','kopiert','Kopieren nicht möglich',', als Orientierung vom 6-Portionen-Original geteilt. 1 EL = 15 ml','Was essen wir heute?','Eine Zufallsauswahl aus deinen aktuellen Filtern.','Nochmal wählen','Dieses Rezept ansehen','Schließen','Keine Rezepte zur Auswahl. Lösche einige Filter.','Noch keine gespeicherten Rezepte','Einkaufsliste','Noch nichts hier. Öffne ein Rezept und tippe auf „Zur Einkaufsliste hinzufügen“.','Mache einen Screenshot oder sende sie mit der Teilen-Schaltfläche.','Teilen','Liste leeren','Entfernen','Tippe neben einer Zutat auf Amazon, um sie zu kaufen. Als Amazon-Partner verdienen wir an qualifizierten Käufen.','Einkaufsliste geleert','Zu Favoriten gespeichert','Aus Favoriten entfernt','Zur Einkaufsliste hinzugefügt (','🌐 Sprache','ca.','1 EL = 15 ml','Suyeonine Einkaufsliste']

META={ # code: html lang, locale, og locale
 'id':('id','id-ID','id_ID'),'es':('es','es-ES','es_ES'),'pt':('pt','pt-BR','pt_BR'),
 'th':('th','th-TH','th_TH'),'zh':('zh-Hans','zh-CN','zh_CN'),'tw':('zh-Hant','zh-TW','zh_TW'),
 'vi':('vi','vi-VN','vi_VN'),'fr':('fr','fr-FR','fr_FR'),'de':('de','de-DE','de_DE')}
MONTHS={
'id':['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],
'es':['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],
'pt':['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],
'th':['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'],
'zh':['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
'tw':['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
'vi':['thg 1','thg 2','thg 3','thg 4','thg 5','thg 6','thg 7','thg 8','thg 9','thg 10','thg 11','thg 12'],
'fr':['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'],
'de':['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez']}
# unit words used in translated data (tbsp,tsp,cup,ladle,servings,pcs,sheets,stalks,head,block,whole,cloves,pack,can,roots,bunch,pieces,handfuls,leaves,bottle)
UNITS={
'id':['sdm','sdt','cangkir','sendok sayur','porsi','buah','lembar','batang','buah','balok','ekor','siung','bungkus','kaleng','akar','ikat','potong','genggam','lembar','botol'],
'es':['cda.','cdta.','taza','cucharón','porciones','uds.','hojas','tallos','cabeza','bloque','entero','dientes','paquete','lata','raíces','manojo','trozos','puñados','hojas','botella'],
'pt':['colher de sopa','colher de chá','xícara','concha','porções','unid.','folhas','talos','cabeça','bloco','inteiro','dentes','pacote','lata','raízes','maço','pedaços','punhados','folhas','garrafa'],
'th':['ช้อนโต๊ะ','ช้อนชา','ถ้วย','ทัพพี','เสิร์ฟ','ชิ้น','แผ่น','ต้น','หัว','ก้อน','ตัว','กลีบ','ห่อ','กระป๋อง','ราก','กำ','ชิ้น','กำมือ','ใบ','ขวด'],
'zh':['汤匙','茶匙','杯','勺','份','个','张','根','颗','块','只','瓣','包','罐','根','把','块','把','片','瓶'],
'tw':['湯匙','茶匙','杯','勺','份','個','張','根','顆','塊','隻','瓣','包','罐','根','把','塊','把','片','瓶'],
'vi':['muỗng canh','muỗng cà phê','cốc','muỗng múc','khẩu phần','cái','lá','cọng','bắp','miếng','con','tép','gói','hộp','củ','bó','miếng','nắm','lá','chai'],
'fr':['c. à soupe','c. à café','tasse','louche','portions','pièces','feuilles','tiges','tête','bloc','entier','gousses','paquet','boîte','racines','botte','morceaux','poignées','feuilles','bouteille'],
'de':['EL','TL','Tasse','Kelle','Portionen','Stück','Blätter','Stangen','Kopf','Block','ganz','Zehen','Packung','Dose','Wurzeln','Bund','Stücke','Handvoll','Blätter','Flasche']}
EN_UNITS=['tbsp','tsp','cup','ladle','servings','pcs','sheets','stalks','head','block','whole','cloves','pack','can','roots','bunch','pieces','handfuls','leaves','bottle']
QUAL={ # about, a little, as needed, to taste, plenty, generously, a pinch (for ingName stripping)
'id':'sekitar|sedikit|secukupnya|sesuai selera|banyak|sejumput',
'es':'aprox.|un poco|al gusto|mucho|generosamente|una pizca|según sea necesario',
'pt':'cerca de|um pouco|a gosto|muito|generosamente|uma pitada|conforme necessário',
'th':'ประมาณ|เล็กน้อย|ตามชอบ|มาก|หยิบมือ|ตามต้องการ',
'zh':'约|少许|适量|按口味|很多|一小撮',
'tw':'約|少許|適量|依口味|很多|一小撮',
'vi':'khoảng|một ít|vừa đủ|theo khẩu vị|nhiều|một nhúm',
'fr':'environ|un peu|au goût|beaucoup|généreusement|une pincée|selon besoin',
'de':'ca.|ein wenig|nach Geschmack|viel|großzügig|eine Prise|nach Bedarf'}
# chip labels aligned with EN CH structure
CHIP_EN=[['Beef','Pork','Chicken','Duck','Pollock roe','Mackerel','Salmon','Shrimp','Squid','Oysters','Dried pollock','Crab','Fish cakes','Tuna'],
['Green onions','Onion','Potatoes','Sweet potatoes','Kabocha','Korean zucchini','Cabbage','Napa cabbage','Bomdong','Minari','Chives','Spinach','Radish','Mushrooms','Tomatoes','Cucumber','Eggplant','Garlic chives','Perilla leaves','Mugwort','Carrots','Bell peppers','Soybean sprouts','Mung bean sprouts','Broccoli','Seaweed','Lemon','Apples'],
['Tofu','Eggs','Cheese','Rice cakes','Noodles','Glass noodles','Bread','Rice','Milk','Ground perilla','Gim seaweed','Corn']]
CHIPS={
'id':[['Daging sapi','Daging babi','Ayam','Bebek','Telur ikan pollock','Makarel','Salmon','Udang','Cumi','Tiram','Pollock kering','Kepiting','Kue ikan','Tuna'],['Daun bawang','Bawang bombai','Kentang','Ubi jalar','Kabocha','Zukini Korea','Kubis','Sawi putih','Bomdong','Minari','Kucai','Bayam','Lobak','Jamur','Tomat','Mentimun','Terong','Kucai bawang','Daun perilla','Mugwort','Wortel','Paprika','Tauge kedelai','Tauge kacang hijau','Brokoli','Rumput laut','Lemon','Apel'],['Tahu','Telur','Keju','Kue beras','Mi','Soun','Roti','Nasi','Susu','Perilla bubuk','Rumput laut gim','Jagung']],
'es':[['Ternera','Cerdo','Pollo','Pato','Huevas de abadejo','Caballa','Salmón','Gambas','Calamar','Ostras','Abadejo seco','Cangrejo','Pasteles de pescado','Atún'],['Cebolletas','Cebolla','Patatas','Boniatos','Kabocha','Calabacín coreano','Repollo','Col china','Bomdong','Minari','Cebollino','Espinacas','Rábano','Setas','Tomates','Pepino','Berenjena','Cebollino de ajo','Hojas de perilla','Artemisa','Zanahorias','Pimientos','Brotes de soja','Brotes de judía mungo','Brócoli','Algas','Limón','Manzanas'],['Tofu','Huevos','Queso','Pasteles de arroz','Fideos','Fideos de cristal','Pan','Arroz','Leche','Perilla molida','Alga gim','Maíz']],
'pt':[['Carne bovina','Porco','Frango','Pato','Ovas de pollock','Cavala','Salmão','Camarão','Lula','Ostras','Pollock seco','Caranguejo','Bolinhos de peixe','Atum'],['Cebolinha','Cebola','Batatas','Batatas-doces','Kabocha','Abobrinha coreana','Repolho','Couve chinesa','Bomdong','Minari','Cebolinha fina','Espinafre','Rabanete','Cogumelos','Tomates','Pepino','Berinjela','Nirá','Folhas de perilla','Artemísia','Cenouras','Pimentões','Broto de soja','Broto de feijão mungo','Brócolis','Algas','Limão','Maçãs'],['Tofu','Ovos','Queijo','Bolinhos de arroz','Macarrão','Macarrão de vidro','Pão','Arroz','Leite','Perilla moída','Alga gim','Milho']],
'th':[['เนื้อวัว','หมู','ไก่','เป็ด','ไข่ปลาพอลล็อก','ปลาแมคเคอเรล','แซลมอน','กุ้ง','ปลาหมึก','หอยนางรม','ปลาพอลล็อกแห้ง','ปู','ลูกชิ้นปลา','ทูน่า'],['ต้นหอม','หอมใหญ่','มันฝรั่ง','มันเทศ','คาโบชา','ซูกินีเกาหลี','กะหล่ำปลี','ผักกาดขาว','บอมดง','มินาริ','กุยช่าย','ผักโขม','หัวไชเท้า','เห็ด','มะเขือเทศ','แตงกวา','มะเขือยาว','กุยช่าย','ใบงาขี้ม้อน','จิงจูฉ่าย','แครอท','พริกหวาน','ถั่วงอก','ถั่วงอกเขียว','บรอกโคลี','สาหร่าย','เลมอน','แอปเปิล'],['เต้าหู้','ไข่','ชีส','ต๊อก','เส้น','วุ้นเส้น','ขนมปัง','ข้าว','นม','งาขี้ม้อนบด','สาหร่ายกิม','ข้าวโพด']],
'zh':[['牛肉','猪肉','鸡肉','鸭肉','明太鱼子','鲭鱼','三文鱼','虾','鱿鱼','牡蛎','干明太鱼','螃蟹','鱼饼','金枪鱼'],['大葱','洋葱','土豆','红薯','南瓜','韩国西葫芦','卷心菜','白菜','春白菜','水芹','韭菜','菠菜','萝卜','蘑菇','番茄','黄瓜','茄子','韭菜','紫苏叶','艾草','胡萝卜','彩椒','黄豆芽','绿豆芽','西兰花','海藻','柠檬','苹果'],['豆腐','鸡蛋','奶酪','年糕','面条','粉丝','面包','米饭','牛奶','紫苏粉','海苔','玉米']],
'tw':[['牛肉','豬肉','雞肉','鴨肉','明太魚子','鯖魚','鮭魚','蝦','魷魚','牡蠣','乾明太魚','螃蟹','魚餅','鮪魚'],['大蔥','洋蔥','馬鈴薯','地瓜','南瓜','韓國櫛瓜','高麗菜','白菜','春白菜','水芹','韭菜','菠菜','蘿蔔','蘑菇','番茄','小黃瓜','茄子','韭菜','紫蘇葉','艾草','胡蘿蔔','彩椒','黃豆芽','綠豆芽','花椰菜','海藻','檸檬','蘋果'],['豆腐','雞蛋','起司','年糕','麵條','冬粉','麵包','米飯','牛奶','紫蘇粉','海苔','玉米']],
'vi':[['Thịt bò','Thịt heo','Gà','Vịt','Trứng cá pollock','Cá thu','Cá hồi','Tôm','Mực','Hàu','Cá pollock khô','Cua','Chả cá','Cá ngừ'],['Hành lá','Hành tây','Khoai tây','Khoai lang','Bí kabocha','Bí ngòi Hàn Quốc','Bắp cải','Cải thảo','Bomdong','Minari','Hẹ','Rau bina','Củ cải','Nấm','Cà chua','Dưa leo','Cà tím','Hẹ tỏi','Lá tía tô Hàn','Ngải cứu','Cà rốt','Ớt chuông','Giá đậu nành','Giá đỗ xanh','Bông cải xanh','Rong biển','Chanh','Táo'],['Đậu hũ','Trứng','Phô mai','Bánh gạo','Mì','Miến','Bánh mì','Cơm','Sữa','Tía tô xay','Rong biển gim','Bắp']],
'fr':[['Bœuf','Porc','Poulet','Canard','Œufs de lieu','Maquereau','Saumon','Crevettes','Calamar','Huîtres','Lieu séché','Crabe','Gâteaux de poisson','Thon'],['Oignons verts','Oignon','Pommes de terre','Patates douces','Kabocha','Courgette coréenne','Chou','Chou chinois','Bomdong','Minari','Ciboulette','Épinards','Radis','Champignons','Tomates','Concombre','Aubergine','Ciboule','Feuilles de périlla','Armoise','Carottes','Poivrons','Germes de soja','Germes de haricot mungo','Brocoli','Algues','Citron','Pommes'],['Tofu','Œufs','Fromage','Gâteaux de riz','Nouilles','Nouilles de verre','Pain','Riz','Lait','Périlla moulue','Algue gim','Maïs']],
'de':[['Rindfleisch','Schweinefleisch','Hähnchen','Ente','Pollackrogen','Makrele','Lachs','Garnelen','Tintenfisch','Austern','Getrockneter Pollack','Krabbe','Fischkuchen','Thunfisch'],['Frühlingszwiebeln','Zwiebel','Kartoffeln','Süßkartoffeln','Kabocha','Koreanische Zucchini','Kohl','Chinakohl','Bomdong','Minari','Schnittlauch','Spinat','Rettich','Pilze','Tomaten','Gurke','Aubergine','Knoblauch-Schnittlauch','Perillablätter','Beifuß','Karotten','Paprika','Sojasprossen','Mungbohnensprossen','Brokkoli','Algen','Zitrone','Äpfel'],['Tofu','Eier','Käse','Reiskuchen','Nudeln','Glasnudeln','Brot','Reis','Milch','Gemahlene Perilla','Gim-Algen','Mais']]}

def esc_re(s): return re.escape(s)
def make(code):
    s=open(f'{BASE}/index-en.html').read()
    # strip data for editing, keep placeholder
    m=re.search(r'<script id="data" type="application/json">.*?</script>',s,re.S)
    data=m.group(0); s=s[:m.start()]+'@@DATA@@'+s[m.end():]
    u=dict(zip(KEYS,UI[code])); html_lang,locale,og=META[code]
    reps=[
     ('<html lang="en">',f'<html lang="{html_lang}">'),
     ('content="en_US"',f'content="{og}"'),
     ('Suyeonine Recipe Finder — 882 Korean Family Recipes',u['title']),
     ('882 Korean family recipes from Suyeonine since 2023.11.23. Search by dish or ingredient.',u['desc']),
     ('Suyeonine Recipe Finder',u['title'].split(' — ')[0]),
     ('🌐 Language',u['language']),
     ('<h1>Suyeonine Recipe Finder</h1>',f"<h1>{u['title'].split(' — ')[0]}</h1>"),
     ('Korean family recipes from Suyeonine since 2023.11.23 — <b><span id="total"></span> recipes</b>. Search by dish name or ingredient.',
      f"{u['lede_pre']}<b><span id=\"total\"></span> {u['recipes']}</b>{u['lede_post']}"),
     ('placeholder="e.g. duck, potato green onion, sotbap"',f"placeholder=\"{u['placeholder']}\""),
     ('aria-label="Search by dish name or ingredient"',f"aria-label=\"{u['search_aria']}\""),
     ('aria-label="Clear search"',f"aria-label=\"{u['clear_search']}\""),
     ('Separate ingredients with spaces to find recipes that use all of them.',u['hint']),
     ('🎲 Pick a menu',u['pick']),('♥ Favorites',u['favorites']),('🛒 Shopping',u['shopping']),
     ('Clear all filters',u['clear_filters']),
     ('Home recipes from Suyeonine, a Korean family of six, collected since 2023.11.23. Each card links to the original Instagram reel.',u['src']),
     ('As an Amazon Associate, we earn from qualifying purchases.',u['disclosure']),
     ('Browse by year',u['browse_year']),
     ('aria-label="Go to search"',f"aria-label=\"{u['go_search']}\""),
     ('aria-label="Open shopping list"',f"aria-label=\"{u['open_cart']}\""),
     ("[0,'All']",f"[0,'{u['all']}']"),
     ("'Meat & seafood'",f"'{u['grp_meat']}'"),("'Vegetables'",f"'{u['grp_veg']}'"),("'More'",f"'{u['grp_more']}'"),
     ('Show fewer ingredients',u['show_fewer']),('See all ingredients (',u['see_all']),
     ('Serving size',u['serving_size']),('Choose servings',u['choose_servings']),
     ("+' servings'",f"+' {u['servings']}'"),("' servings'",f"' {u['servings']}'"),
     ("' (original)'",f"' ({u['original']})'"),
     ('The original amounts feed our family of six. Ingredient and instruction amounts for 2, 3 or 4 servings are simply divided from the original, so use them as a guide and season to taste. 1 tbsp = 15 ml.',u['serv_note']),
     ('How to make it',u['how']),('Watch the Instagram reel',u['watch_reel']),
     ('Copy ingredients',u['copy_ing']),('Copy instructions',u['copy_inst']),
     ('♥ Saved',u['saved']),('♡ Save',u['save']),('Add to shopping list',u['add_cart']),
     ('Please check the original Instagram post for the ingredients and instructions.',u['detail_empty']),
     ('🛒 Shop Korean ingredients on Amazon',u['shop_amazon']),
     ("'Ingredients'",f"'{u['ingredients']}'"),("'Instructions'",f"'{u['instructions']}'"),
     ("ids.length+' recipes'",f"ids.length+' {u['recipes']}'"),
     ('No matching recipes',u['no_match']),
     ('No saved recipes yet. Open a recipe and tap the heart.',u['no_saved_long']),
     ('Try another name or ingredient, or clear one of the ingredient filters.',u['try_another']),
     ('Show more · ',u['show_more']+' · '),("+' recipes left'",f"+' {u['recipes_left']}'"),
     ("label+' copied'",f"label+' {u['copied']}'"),('Could not copy',u['could_not_copy']),
     (', divided from the 6-serving original as a guide. 1 tbsp = 15 ml',u['divided']),
     (', original',', '+u['original']),
     ('What should we eat today?',u['what_eat']),
     ('A random pick from your current filters.',u['random_sub']),
     ('Pick again',u['pick_again']),('See this recipe',u['see_recipe']),
     ('>Close</button>',f">{u['close']}</button>"),
     ('No recipes to pick from. Clear some filters.',u['no_pick']),
     ('No saved recipes yet',u['no_saved']),
     ('Shopping list',u['shopping_list']),
     ("Nothing here yet. Open a recipe and tap \\'Add to shopping list\\'.",u['nothing_yet']),
     ('Screenshot it, or send it with the share button.',u['screenshot']),
     ('>Share</button>',f">{u['share']}</button>"),('Clear list',u['clear_list']),
     ('aria-label="Remove ',f"aria-label=\"{u['remove']} "),
     ('Tap Amazon next to an ingredient to shop for it. '+u['disclosure'],u['tap_amazon']),
     ('Shopping list cleared',u['list_cleared']),
     ('Saved to favorites',u['saved_fav']),('Removed from favorites',u['removed_fav']),
     ('Added to shopping list (',u['added_cart']),
     ("'Suyeonine shopping list'",f"'{u['shop_list_title']}'"),
     ('<h4>Suyeonine shopping list</h4>',f"<h4>{u['shop_list_title']}</h4>"),
     ('1 tbsp = 15 ml',u['tbsp_eq']),
     ("'en-US'",f"'{locale}'"),
     ('suyenini-cart-en',f'suyenini-cart-{code}'),
     ('en.html',f'{code}.html'),
     ("var LANG='en';",f"var LANG='{code}';"),
    ]
    for a,b in reps: s=s.replace(a,b)
    # months
    s=s.replace("['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']",
                '['+','.join("'"+x+"'" for x in MONTHS[code])+']')
    # date format: keep ISO-ish for zh/tw/th/vi; others day month year
    s=s.replace("return long?(mon+' '+(+p[2])+', '+p[0]):(mon+' '+(+p[2])+', '+p[0]);",
                "return (+p[2])+' '+mon+' '+p[0];")
    # units in scaling/parsing
    units=UNITS[code]
    scale='|'.join(esc_re(x) for x in sorted(units,key=len,reverse=True))+'|kg|ml|L|l|g'
    s=re.sub(r"var SCALE_UNITS='[^']*';",f"var SCALE_UNITS='{scale}';",s)
    step='|'.join(esc_re(x) for x in sorted(set(units+['eggs','onions']),key=len,reverse=True))+'|kg|ml|L|l|g'
    s=re.sub(r"var STEP_UNITS='[^']*';",f"var STEP_UNITS='{step}';",s)
    s=s.replace("(kg|ml|L|l|g|tbsp|tsp|cup|ladle|servings|pcs|sheets|stalks|head|block|whole|cloves|pack|can|roots|bunch|pieces|handfuls|leaves|bottle)",
                "(kg|ml|L|l|g|"+'|'.join(esc_re(x) for x in sorted(units,key=len,reverse=True))+")")
    # about word
    s=s.replace("'about '",f"'{u['about']} '").replace("(about\\s*)",f"({esc_re(u['about'])}\\s*)").replace("(?:about\\s*)",f"(?:{esc_re(u['about'])}\\s*)")
    s=s.replace("' about '",f"' {u['about']} '")
    # qualifier stripping
    s=s.replace("(about|a little|as needed|to taste|plenty|generously|a pinch)",f"({QUAL[code]})")
    s=s.replace("(about|a little|as needed|to taste)",f"({QUAL[code]})")
    # chips: replace labels and regexes
    for gi,group in enumerate(CHIP_EN):
        for ci,en_label in enumerate(group):
            loc=CHIPS[code][gi][ci]
            # replace ['Label',/regex/] pattern
            pat=re.compile(r"\['"+re.escape(en_label)+r"',/[^/]*/[a-z]*\]")
            s=pat.sub("['"+loc.replace("'","’")+"',/"+esc_re(loc.lower())+"/i]",s,count=1)
    # language menu
    s=re.sub(r"  var LANGUAGES=\[.*?\n  \];",LANGUAGES_JS,s,flags=re.S)
    s=s.replace('@@DATA@@',data)
    open(f'{BASE}/index-{code}.html','w').write(s)
    print('wrote',code,len(s))

def update_existing():
    # add full LANGUAGES menu to ko/en/jp templates
    for fn in ['index.html','index-en.html','index-jp.html']:
        p=f'{BASE}/{fn}'; s=open(p).read()
        s2=re.sub(r"  var LANGUAGES=\[.*?\n  \];",LANGUAGES_JS,s,flags=re.S)
        if s2!=s: open(p,'w').write(s2); print('menu updated',fn)

if __name__=='__main__':
    for code in ['id','es','pt','th','zh','tw','vi','fr','de']: make(code)
    update_existing()
