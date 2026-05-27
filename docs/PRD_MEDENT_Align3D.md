# BẢN ĐẶC TẢ YÊU CẦU SẢN PHẨM (PRD): HỆ THỐNG CHỈNH NHA KỸ THUẬT SỐ TOÀN DIỆN MEDENT ALIGN 3D

| Mục | Thông tin chi tiết |
|---|---|
| **Dự án** | MEDENT Align 3D (Hệ thống Chỉnh nha Kỹ thuật số & Chế tác khay niềng trong suốt) |
| **Phiên bản** | 1.0 (Draft) |
| **Ngày cập nhật** | 27/05/2026 |
| **Chủ sản phẩm (Product Owner)** | Giám đốc Giải pháp kỹ thuật số MEDENT (Digital Dentistry Lead) |
| **Tài liệu pháp lý tham chiếu** | Luật Khám bệnh, chữa bệnh 2023; Nghị định 13/2023/NĐ-CP; Thông tư 32/2023/TT-BYT |
| **Bản sắc thương hiệu áp dụng** | Triết lý H.O.N.E.S.T; Màu chủ đạo `#AF1F24` & `#414141`; Phông chữ Montserrat & Inter |
| **Trạng thái** | Draft – Chờ Ban Giám Đốc phê duyệt triển khai |

---

## 1. Tổng Quan Dự Án (Project Overview)

- **Tên dự án:** MEDENT Align 3D (Platform B2B2C kết nối Nha khoa và Sản xuất khay chỉnh nha).
- **Tầm nhìn (Vision):** Trở thành hệ sinh thái chỉnh nha số hóa khép kín và toàn diện nhất tại Việt Nam. Kết nối liền mạch từ bước quét mẫu hàm 3D tại phòng khám, lên phác đồ dịch chuyển răng tự động bằng AI, duyệt thiết kế trực tuyến đến chế tác tự động bằng công nghệ in 3D CAD/CAM chuẩn Đức từ Dentsply Sirona.
- **Mục tiêu chiến lược:**
    1. **Số hóa quy trình tương tác lâm sàng:** Chuyển đổi 100% việc gửi dữ liệu dấu hàm, chụp hình chân dung và phim X-quang từ thủ công (qua mạng xã hội, email) sang hệ thống Cloud tập trung của MEDENT.
    2. **Tối ưu hóa thời gian thiết kế (Turnaround Time):** Rút ngắn quy trình từ lúc bác sĩ gửi yêu cầu đến khi nhận Setup 3D từ 5 ngày xuống dưới 48 giờ.
    3. **Nâng cao hiệu quả lâm sàng:** Đưa độ chính xác quỹ đạo di chuyển răng đạt 99.9% nhờ kết hợp thuật toán AI và đội ngũ bác sĩ chuyên môn lâm sàng (Human-in-the-loop).
    4. **Gia tăng trải nghiệm & tỷ lệ tuân thủ đeo khay:** Cung cấp ứng dụng di động cho bệnh nhân để tự theo dõi tiến trình đeo khay (Wear tracker) và chẩn đoán độ khít khay bằng ảnh chụp AI (AI Fit-check).

---

## 2. Bối Cảnh & Vấn Đề (Context & Problems)

### 2.1. Vấn đề đo lường được
- **Quy trình tương tác rườm rà:** Việc gửi file quét hàm 3D (file STL nặng từ 10-30MB) và hình ảnh lâm sàng hiện tại của các bác sĩ qua Zalo/Drive gây phân mảnh thông tin, mất trung bình 3-5 ngày trao đổi chỉnh sửa phác đồ do thiếu kênh duyệt tập trung.
- **Tỷ lệ bệnh nhân không tuân thủ đeo khay cao:** Việc niềng răng trong suốt đòi hỏi bệnh nhân đeo khay tối thiểu 22 giờ/ngày. Tỷ lệ tuân thủ thực tế hiện tại chỉ đạt dưới 65% nếu không có sự nhắc nhở và theo dõi sát sao, dẫn đến việc răng di chuyển lệch hướng.
- **Tỷ lệ phải sản xuất lại khay (Refinement Rate) cao:** Do bệnh nhân đeo khay không đủ giờ hoặc khay bị hở nhưng không được phát hiện sớm, dẫn đến răng không dịch chuyển đúng phác đồ. Nha khoa phải lấy dấu lại và in lại khay mới, làm tăng chi phí sản xuất lên 25-30% và kéo dài thời gian điều trị.
- **Khó chốt dịch vụ tại ghế:** Bác sĩ tại phòng khám thiếu công cụ giả lập nhanh thời gian điều trị và mô phỏng trực quan nụ cười tương lai (Smile Simulation) để bệnh nhân thấy trước kết quả một cách sinh động, giảm tỷ lệ đồng ý điều trị của khách hàng.

### 2.2. Tác động nếu không giải quyết
- **Lãng phí chi phí sản xuất:** MEDENT phải gánh chịu chi phí in ấn khí cụ bổ sung mà không thể thu thêm tiền từ bệnh nhân.
- **Giảm uy tín thương hiệu:** Kết quả điều trị không như mong đợi khiến bác sĩ mất niềm tin vào chất lượng khay MEDENT, ảnh hưởng trực tiếp đến uy tín phân phối thiết bị y tế của công ty.
- **Mất lợi thế cạnh tranh:** Các hãng chỉnh nha nước ngoài (như Invisalign) hoặc các công ty khởi nghiệp công nghệ giá rẻ đang đẩy mạnh tiếp thị số hóa; nếu MEDENT không tự chủ được nền tảng phần mềm B2B2C, công ty sẽ mất thị phần Digital Dentistry tại Việt Nam.

---

## 3. Triết Lý Cốt Lõi H.O.N.E.S.T Trong Định Hướng Sản Phẩm

Thiết kế hệ thống MEDENT Align 3D tuân thủ nghiêm ngặt 6 giá trị cốt lõi của công ty:

```mermaid
graph TD
    HONEST["HỆ THỐNG MEDENT ALIGN 3D"] --> H["Honest (Trung thực)"]
    HONEST --> O["Opportunity (Cơ hội)"]
    HONEST --> N["Need (Nhu cầu)"]
    HONEST --> E["Efficiency (Hiệu quả)"]
    HONEST --> S["Solutions (Giải pháp)"]
    HONEST --> T["Trust / Together (Đồng hành)"]

    style HONEST fill:#af1f24,stroke:#333,stroke-width:2px,color:#fff
    style H fill:#f5f5f7,stroke:#414141,stroke-width:1px
    style O fill:#f5f5f7,stroke:#414141,stroke-width:1px
    style N fill:#f5f5f7,stroke:#414141,stroke-width:1px
    style E fill:#f5f5f7,stroke:#414141,stroke-width:1px
    style S fill:#f5f5f7,stroke:#414141,stroke-width:1px
    style T fill:#f5f5f7,stroke:#414141,stroke-width:1px
```

*   **Honest (Trung thực):** Minh bạch tuyệt đối các thông số lâm sàng và độ lệch răng. Công cụ giả lập lộ trình không cường điệu hóa kết quả, hiển thị chính xác giới hạn điều trị của khay niềng trong suốt so với phẫu thuật hàm hoặc mắc cài kim loại.
*   **Opportunity (Cơ hội):** Cung cấp các công cụ tiếp thị trực quan (Smile Simulator, Aligner Calculator) để hỗ trợ các phòng khám đối tác chốt dịch vụ, mở ra cơ hội gia tăng doanh thu và vị thế chuyên môn cho Bác sĩ.
*   **Need (Nhu cầu):** Thiết kế giao diện Clinic Portal đơn giản hóa tối đa các trường thông tin lâm sàng theo đúng thói quen ghi bệnh án của Bác sĩ Răng Hàm Mặt tại Việt Nam.
*   **Efficiency (Hiệu quả):** Tích hợp AI hỗ trợ Kỹ thuật viên tự động tách răng (segmentation) và lập quỹ đạo dịch chuyển sơ bộ để rút ngắn 50% thời gian thiết kế phác đồ điều trị, tăng năng suất sản xuất tại Labo.
*   **Solutions (Giải pháp):** Cung cấp giải pháp khép kín hoàn chỉnh: Máy quét trong miệng Dentsply Sirona $\rightarrow$ Phần mềm AI Setup $\rightarrow$ Chế tác khay CAM $\rightarrow$ Ứng dụng theo dõi bệnh nhân.
*   **Trust / Together (Đồng hành):** Lưu vết toàn bộ nhật ký thay đổi phác đồ, lịch sử đeo khay của bệnh nhân và hình ảnh đối chiếu lâm sàng để xây dựng lòng tin lâu dài giữa MEDENT, Bác sĩ và Bệnh nhân.

---

## 4. Đối Tượng Sử Dụng & Personas (Stakeholders)

| Persona | Vai trò chính | Hành vi & Nhu cầu cốt lõi |
|---|---|---|
| **Bác sĩ Nha khoa (Dentist - B2B)** | Người chỉ định & Kiểm soát điều trị | - Gửi thông tin ca lâm sàng, tải file quét 3D (.STL/.PLY).<br>- Duyệt/Chỉnh sửa phác đồ di chuyển răng 3D (3D Setup).<br>- Theo dõi tiến độ đeo khay của bệnh nhân từ xa qua bảng dashboard. |
| **Bệnh nhân (Patient - End User)** | Người trực tiếp sử dụng khay niềng | - Sử dụng ứng dụng trên điện thoại để đếm giờ đeo khay (mục tiêu 22h/ngày).<br>- Chụp ảnh răng hàng tuần gửi qua App để AI kiểm tra độ ôm sát.<br>- Hỏi đáp nhanh về cảm giác đau, rụng răng, mất khay qua Chatbot AI. |
| **Kỹ thuật viên MEDENT (Designer)** | Thiết kế phác đồ chỉnh nha 3D | - Tiếp nhận dữ liệu 3D, sử dụng công cụ AI để tách răng.<br>- Thiết kế quỹ đạo dịch chuyển răng an toàn về mặt sinh học răng miệng.<br>- Chỉnh sửa phác đồ theo yêu cầu của Bác sĩ điều trị. |
| **Kỹ thuật viên Labo MEDENT (Operator)**| Vận hành sản xuất khay niềng | - Nhận phác đồ đã được duyệt sản xuất.<br>- Vận hành máy in 3D mẫu hàm, máy hút ép khay nhựa sinh học y tế Đức.<br>- Kiểm định chất lượng (QC), dán nhãn định danh và đóng gói gửi Logistics. |
| **Hệ thống Trí tuệ Nhân tạo (AI Engine)**| Trợ lý phân tích & Vận hành tự động | - Tự động hóa khâu tiền xử lý 3D (phân tách răng, căn chỉnh khớp cắn).<br>- Phân tích hình ảnh răng miệng bệnh nhân để phát hiện lỗi hở khay.<br>- Vận hành chatbot tư vấn trả lời FAQ tự động dựa trên RAG. |

---

## 5. Mục Tiêu, Phi Mục Tiêu & Tiêu Chí Thành Công

### 5.1. Mục tiêu sản phẩm (Goals)
- **G1 (B2B Portal):** Đạt 100% quy trình trao đổi dữ liệu 3D và phê duyệt phác đồ Setup diễn ra hoàn toàn trực tuyến trên Clinic Portal của MEDENT.
- **G2 (Tối ưu hóa Labo):** Tăng công suất xử lý phác đồ của Kỹ thuật viên MEDENT thêm 40% nhờ module AI tự động phân tách răng (Automatic Tooth Segmentation).
- **G3 (Sự tuân thủ đeo khay):** Đạt tỷ lệ bệnh nhân tuân thủ đeo khay trên 22 giờ/ngày tăng từ dưới 65% lên $\ge$ 80% trong 6 tháng sử dụng App.
- **G4 (Tỷ lệ Refinement):** Giảm tỷ lệ phải quét răng lại để sản xuất lại khay bổ sung giữa lộ trình điều trị từ 25% xuống dưới 12% toàn hệ thống.

### 5.2. Phi mục tiêu (Non-Goals)
- **Không thay thế chẩn đoán bệnh lý của bác sĩ:** Hệ thống không tự động đưa ra kết luận về các bệnh lý nha chu nặng, sâu răng, hay tiêu xương ổ răng mà chỉ tập trung vào quỹ đạo dịch chuyển cơ học của răng.
- **Không cung cấp mô hình tự niềng răng tại nhà:** Sản phẩm bắt buộc phải có sự đồng hành của Bác sĩ chỉ định. MEDENT Align 3D tuyệt đối không bán trực tiếp khay cho bệnh nhân khi không có hồ sơ liên kết với phòng khám.
- **Không quản lý doanh thu/lịch hẹn chung của phòng khám:** Không phát triển các tính năng ERP, quản lý nhân viên hay thu chi ngoài phạm vi dịch vụ khay niềng của MEDENT.

### 5.3. Tiêu chí thành công (Success Metrics)

| Chỉ số KPI | Phương pháp đo lường | Mục tiêu v1.0 | Tần suất đo |
|---|---|---|---|
| **Design Turnaround Time (TAT)** | Thời gian từ khi nhận ca đến khi trả phác đồ 3D Setup lần đầu | $\le$ 36 giờ | Hàng tuần |
| **Patient Retention & Engagement (DAU/MAU)** | Tỷ lệ bệnh nhân vào App chụp ảnh răng / đếm giờ đeo khay hàng ngày | $\ge$ 70% | Hàng tháng |
| **AI Fit-check Accuracy** | Độ chính xác của AI trong phát hiện khay bị hở so với bác sĩ lâm sàng | $\ge$ 92% | Hàng quý |
| **Refinement Rate** | % số ca cần quét răng lại để thiết kế lại khay do sai lệch quỹ đạo | $\le$ 12% | Hàng quý |
| **Net Promoter Score (NPS) - Bác sĩ** | Khảo sát mức độ giới thiệu hệ thống của Bác sĩ nha khoa đối tác | $\ge$ 8.0 / 10 | Hàng 6 tháng |
| **System Uptime** | Tỷ lệ khả dụng của Clinic Portal và API kết nối sản xuất | $\ge$ 99.9% | Hàng tháng |

---

## 6. Các Tính Năng Cốt Lõi (Core Features)

### 6.1. Cổng Thông Tin Bác Sĩ (Clinic Portal - Web & Tablet)

- **Quản lý Hồ sơ Bệnh án Số hóa:**
    - Giao diện nhập thông tin hành chính, bệnh sử chỉnh nha, chỉ định lâm sàng.
    - Hỗ trợ tải lên đa định dạng dữ liệu: File 3D quét hàm trong miệng (`.stl`, `.ply`), ảnh chụp chân dung/khớp cắn (`.jpg`, `.png`), phim X-quang (`.dcm`, `.jpg`).
- **Trình xem 3D Setup Tương tác (Interactive 3D Viewer):**
    - Sử dụng thư viện WebGL/Three.js hiển thị mô hình răng 3D trực quan trên trình duyệt máy tính và máy tính bảng không cần cài đặt phần mềm.
    - Xem diễn tiến di chuyển răng theo từng khay (từ khay số 1 đến khay cuối cùng) bằng thanh trượt thời gian (Timeline Slider).
    - Đo đạc thông số khoảng kẽ răng (IPR), độ nghiêng, xoay của từng răng đơn lẻ.
- **Kênh Tương tác & Duyệt Phác đồ:**
    - Nút "Duyệt Sản Xuất" để kích hoạt lệnh in 3D tại Labo MEDENT.
    - Nút "Yêu Cầu Chỉnh Sửa": Bác sĩ có thể ghi chú văn bản hoặc vẽ ghi chú trực tiếp lên bề mặt răng 3D (3D annotation) gửi kỹ thuật viên chỉnh sửa phác đồ.

### 6.2. Ứng Dụng Đồng Hành Của Bệnh Nhân (Patient App - iOS & Android)

- **Trình Giả Lập AI Lộ Trình Chỉnh Nha (Aligner Calculator):**
    - Tích hợp phiên bản cải tiến từ landing page `index.html`. Cho phép bệnh nhân nhập nhóm tuổi và mức độ khấp khểnh sơ bộ để AI ước lượng thời gian điều trị và số lượng khay niềng dự kiến.
- **Trình Giả Lập Nụ Cười AI (AI Smile Simulator):**
    - Người dùng chụp ảnh khuôn mặt cười trực diện.
    - Thuật toán Generative AI phân tích cấu trúc răng hiện tại và ghép mô hình răng sau khi đều đặn vào nụ cười để trả về ảnh mô phỏng nụ cười tương lai rạng rỡ trong vòng 30 giây.
- **Smart Wear Tracker (Đếm giờ & nhắc nhở):**
    - Đếm ngược thời gian đeo khay hàng ngày. Gửi thông báo đẩy (push notification) nhắc nhở đeo khay lại sau khi ăn uống.
    - Nhắc nhở ngày đổi sang cặp khay tiếp theo (ví dụ: mỗi 10 ngày).
- **AI Aligner Fit-check (Chụp ảnh kiểm tra độ khít):**
    - Bệnh nhân chụp ảnh cận cảnh răng khi đang đeo khay hàng tuần qua camera điện thoại (hướng dẫn khung căn chỉnh thông minh).
    - AI phát hiện khoảng hở dọc viền nướu hoặc các kẽ răng. Nếu phát hiện khoảng hở vượt quá mức an toàn ($> 0.5\text{mm}$), hệ thống tự động cảnh báo bệnh nhân đeo lại khay đúng cách hoặc thông báo cho Bác sĩ điều trị kiểm tra lâm sàng.

### 6.3. Hệ Thống Điều Phối & Sản Xuất Tại Labo MEDENT (Lab Execution System)

- **AI Tooth Segmentation (Tự động tách răng):**
    - AI tự động nhận diện và phân tách 32 răng từ file scan hàm thô thành các thực thể hình học 3D riêng biệt, giảm thời gian xử lý thủ công của Kỹ thuật viên thiết kế từ 45 phút xuống dưới 5 phút.
- **Hệ thống Quản lý Hàng đợi Sản xuất (Manufacturing Queue):**
    - Phân luồng đơn hàng tự động từ lúc Bác sĩ duyệt phác đồ.
    - Xuất file in 3D mẫu hàm (`.stl`) tương thích trực tiếp với hệ thống máy in 3D của Dentsply Sirona.
    - Quản lý quy trình: In 3D $\rightarrow$ Hút ép khay nhựa y tế $\rightarrow$ Cắt laser viền khay $\rightarrow$ Đánh bóng $\rightarrow$ Khử trùng UV $\rightarrow$ Đóng gói.
- **QR Code & RFID Tracking:**
    - Mỗi cặp khay in laser chìm mã QR định danh (gồm ID ca bệnh, số khay, ngày sản xuất) để tránh nhầm lẫn giữa hàng nghìn ca sản xuất mỗi ngày.

### 6.4. Trợ Lý Nha Khoa AI (MEDENT AI Assistant)

- Tích hợp mô hình ngôn ngữ lớn (LLM) qua RAG (Retrieval-Augmented Generation), được nạp cơ sở tri thức từ tài liệu chuyên môn chỉnh nha kỹ thuật số và cẩm nang hướng dẫn sử dụng khay của MEDENT.
- Hỗ trợ trả lời 24/7 các thắc mắc thường gặp: cách vệ sinh khay niềng, xử lý khi mất khay, cảm giác đau ê ẩm những ngày đầu đeo khay mới, v.v.

---

## 7. Yêu Cầu Về Trí Tuệ Nhân Tạo (AI Specifications)

| Tên Module AI | Đầu Vào (Input) | Đầu Ra (Output) & Hành Động | Yêu Cầu Giải Thích (Explainability) & An Toàn |
|---|---|---|---|
| **AI Smile Simulator** | - Ảnh chân dung cười trực diện (RGB).<br>- Tình trạng răng (khấp khểnh, thưa, hô). | Ảnh chân dung cười mô phỏng với hàm răng đã được xếp đều đặn và căn chỉnh đúng tỷ lệ nhân trắc học. | Bắt buộc hiển thị cảnh báo: *"Hình ảnh mang tính chất mô phỏng giả lập. Kết quả thực tế phụ thuộc vào phác đồ điều trị của bác sĩ."* |
| **AI Aligner Fit-check**| - Ảnh chụp răng cận cảnh góc trực diện, trái, phải khi đang đeo khay. | - Trạng thái: `Khít hoàn toàn` hoặc `Cảnh báo hở khay`.<br>- Tọa độ khoanh vùng vị trí bị hở khay trên ảnh chụp. | Chỉ ra kẽ hở giữa khay và mặt nhai hoặc nướu răng để bác sĩ kiểm tra lại attachment/quỹ đạo di chuyển. |
| **AI Tooth Segmentation**| File scan hàm 3D định dạng lưới tam giác thô (`.stl` / `.ply`). | Mô hình 3D đã được dán nhãn, tách rời từng răng thành các layer riêng lẻ (Tooth #11 đến #48). | Phải cho phép Kỹ thuật viên điều chỉnh thủ công các đường ranh giới chân răng nếu AI nhận diện lệch. |
| **MEDENT AI Assistant** | Câu hỏi dạng văn bản của Bệnh nhân. | Câu trả lời tiếng Việt chính xác, thân thiện, trích nguồn từ tài liệu y khoa chính thức của MEDENT. | Tuyệt đối từ chối kê đơn thuốc hoặc chẩn đoán thay bác sĩ. Luôn có câu chốt: *"Nếu gặp cơn đau kéo dài, vui lòng liên hệ ngay với Bác sĩ điều trị của bạn."* |

---

## 8. Mô Hình Dữ Liệu (High-Level Data Model)

```mermaid
erDiagram
    USER ||--o{ PATIENT_RECORD : manages
    USER {
        int id PK
        string full_name
        string email
        string role "Dentist / Patient / Tech / Admin"
        string license_id "For Dentists"
        string clinic_name
    }
    PATIENT_RECORD ||--o{ THREED_SETUP : has
    PATIENT_RECORD {
        int id PK
        int dentist_id FK
        string full_name
        date dob
        string gender
        string raw_scan_url
    }
    THREED_SETUP ||--o{ MANUFACTURING_ORDER : triggers
    THREED_SETUP {
        int id PK
        int patient_id FK
        int version
        string stl_file_url
        string status "Draft / Pending_Review / Approved / Rejected"
        int total_trays_upper
        int total_trays_lower
        string designer_notes
    }
    MANUFACTURING_ORDER {
        int id PK
        int setup_id FK
        string status "Pending / Printing / Thermoforming / Laser_Cutting / QC / Shipped"
        string qr_code_id
        date created_at
        date shipped_at
    }
    PATIENT_RECORD ||--o{ AI_FIT_CHECK : logged
    AI_FIT_CHECK {
        int id PK
        int patient_id FK
        int tray_number
        string photo_url
        string status "Pass / Warning"
        float max_gap_mm
        datetime checked_at
    }
```

---

## 9. Tuân Thu Pháp Lý & Quyền Riêng Tư (Compliance & Privacy)

- **Bảo mật dữ liệu y tế cá nhân:** Hình ảnh khuôn mặt của bệnh nhân, phim chụp X-quang và file scan 3D răng miệng được phân loại là dữ liệu nhạy cảm. Hệ thống phải tuân thủ nghiêm ngặt **Nghị định 13/2023/NĐ-CP** về bảo vệ dữ liệu cá nhân tại Việt Nam:
    - Mọi dữ liệu hình ảnh khuôn mặt truyền tải qua internet phải được mã hóa bằng giao thức HTTPS/TLS 1.3 và lưu trữ dưới dạng mã hóa AES-256.
    - Cung cấp cơ chế thu thập sự đồng ý rõ ràng (consent form kỹ thuật số) từ bệnh nhân trước khi tải ảnh khuôn mặt lên hệ thống để thực hiện Smile Simulator.
- **Tuân thủ quy chuẩn Y tế:**
    - Toàn bộ khí cụ khay niềng sản xuất từ Labo phải có chứng nhận xuất xứ rõ ràng cho vật liệu nhựa sinh học (Đạt chứng nhận y tế CE, FDA và được Bộ Y tế Việt Nam cấp phép lưu hành thiết bị y tế).
    - Quy trình phân cấp ký duyệt: Bác sĩ điều trị là người duy nhất có thẩm quyền bấm nút phê duyệt sản xuất phác đồ lâm sàng. Kỹ thuật viên MEDENT không được tự ý gửi file sản xuất khi chưa có chữ ký số hoặc lệnh duyệt từ Bác sĩ.

---

## 10. Yêu Cầu Phi Chức Năng (Non-Functional Requirements)

- **Hiệu năng Render 3D:**
    - Trình xem 3D Setup Viewer trên Web và App phải tải và hiển thị file 3D hàm răng (dung lượng nén $\le 15\text{MB}$) trong vòng $\le 3$ giây dưới điều kiện mạng 4G tiêu chuẩn.
    - Tốc độ khung hình render xoay mô hình 3D răng phải đạt tối thiểu 60 FPS để không gây giật lag trên các thiết bị di động tầm trung.
- **Thời gian đáp ứng của AI:**
    - Thời gian sinh ảnh giả lập nụ cười tương lai (AI Smile Simulator) $\le 30$ giây từ khi tải ảnh lên hoàn tất.
    - Phân tích ảnh Fit-check và trả kết quả cảnh báo $\le 10$ giây.
- **Bảo mật & Phân quyền:**
    - Áp dụng phân quyền truy cập dựa trên vai trò (RBAC): Bác sĩ chỉ được quyền xem hồ sơ bệnh nhân do chính mình tạo ra hoặc được phân quyền chéo trong cùng phòng khám. Bệnh nhân chỉ xem được dữ liệu của chính mình.
    - Nhật ký hệ thống (Audit log) ghi lại chính xác thời điểm Bác sĩ nhấn nút phê duyệt phác đồ để làm bằng chứng pháp lý khi xảy ra tranh chấp lâm sàng.

---

## 11. Lộ Trình Triển Khai (Roadmap)

| Giai đoạn | Thời gian | Hoạt động chính | Kết quả đầu ra |
|---|---|---|---|
| **Giai đoạn 1: Khởi động & AI Engine** | Tháng 06/2026 – 08/2026 | - Nghiên cứu và huấn luyện mô hình AI Segmentation & Smile Simulator.<br>- Xây dựng cơ sở dữ liệu nha khoa chuẩn. | - API AI core sẵn sàng.<br>- MVP bộ phân tách răng tự động. |
| **Giai đoạn 2: Phát triển Clinic Portal** | Tháng 09/2026 – 11/2026 | - Thiết kế UI/UX theo Brand Guidelines của MEDENT.<br>- Phát triển Web Viewer 3D sử dụng Three.js.<br>- Tích hợp tính năng duyệt phác đồ. | - Beta version của Clinic Portal cho B bác sĩ dùng thử nghiệm (10 nha khoa đối tác chiến lược). |
| **Giai đoạn 3: Phát triển App Bệnh nhân** | Tháng 12/2026 – 02/2027 | - Xây dựng App trên iOS và Android.<br>- Tích hợp AI Smile Simulator, Wear Tracker và AI Fit-check.<br>- Tích hợp Chatbot AI tư vấn. | - Phát hành App trên App Store & Google Play.<br>- Kết nối thông tin liên thông Portal Bác sĩ. |
| **Giai đoạn 4: Tích hợp Labo & Go-live** | Tháng 03/2027 – 05/2027 | - Kết nối phần mềm Portal với hệ thống máy in 3D Labo MEDENT.<br>- Thử nghiệm kiểm tra độ bền hệ thống và bảo mật thông tin.<br>- Đào tạo kỹ thuật viên Labo và đội ngũ sales. | - Phát hành chính thức phiên bản MEDENT Align 3D v1.0 tại Hội nghị Chỉnh nha Toàn quốc (12/05/2027). |

---

## 12. Quản Trị Rủi Ro (Risk Register)

| Mã | Mô tả rủi ro | Mức độ | Biện pháp giảm thiểu |
|---|---|---|---|
| **R1** | Thuật toán AI phân tích Fit-check báo sai kết quả (False Positive) khiến bệnh nhân lo lắng hoặc chủ quan đeo tiếp khay hở. | **Cao** | Thiết lập ngưỡng nhạy cảm an toàn cao. Mọi cảnh báo đỏ từ AI đều kèm theo khuyến nghị gửi hình ảnh trực tiếp cho Bác sĩ điều trị phê duyệt lại (Human validation). |
| **R2** | Rò rỉ hình ảnh khuôn mặt của bệnh nhân, vi phạm Nghị định 13/2023/NĐ-CP. | **Cao** | Áp dụng cơ chế nặc danh hóa (Anonymization): Tách rời cơ sở dữ liệu ảnh khuôn mặt và thông tin định danh cá nhân (Họ tên, SĐT). Chỉ kết nối thông qua một ID hash duy nhất. Mã hóa dữ liệu trên Server. |
| **R3** | Bác sĩ từ chối sử dụng hệ thống vì giao diện xem 3D phức tạp hoặc giật lag trên máy tính cấu hình yếu tại phòng khám. | **Trung bình** | Tối ưu hóa đa lưới (polygon decimation) cho file 3D trước khi render. Thiết kế quy trình duyệt phác đồ tối giản hóa trong vòng 3 cú click chuột. Tổ chức các buổi đào tạo trực tiếp. |
| **R4** | Sai lệch kích thước khay thực tế sau khi ép nhựa so với phác đồ 3D kỹ thuật số. | **Cao** | Thiết lập quy trình hiệu chuẩn (calibration) máy in 3D mẫu hàm và máy ép định kỳ hàng tuần. Đo đạc mẫu ngẫu nhiên bằng thước kẹp điện tử chính xác cao trước khi đóng gói. |

---

## 13. Câu Hỏi Mở (Open Questions)

1. **Vấn đề đồng bộ với máy quét của bên thứ ba:** Hệ thống có tự động lấy file scan từ tài khoản Cloud của các hãng máy quét lớn (như Align Technology's iTero, 3Shape Trios) thông qua API để bác sĩ không cần tải file về rồi upload thủ công hay không?
2. **Cơ chế thanh toán chi phí sản xuất:** Bác sĩ sẽ thanh toán trực tuyến qua cổng thanh toán tích hợp trên Portal (như Momo, VNPAY, Thẻ tín dụng) khi phê duyệt sản xuất hay duy trì cơ chế công nợ thanh toán theo tháng của MEDENT?
3. **Quy định pháp lý về bảo vệ dữ liệu:** Việc lưu trữ hình ảnh y khoa trên máy chủ đám mây (Cloud) tại Việt Nam cần đăng ký cấp phép trang thiết bị y tế phân loại mấy (A, B, C, D) theo nghị định quản lý trang thiết bị y tế mới nhất?

---
*Tài liệu Đặc tả Sản phẩm này được thiết kế dựa trên các tiêu chuẩn nhận diện thương hiệu MEDENT và quy trình phát triển sản phẩm y tế số hóa chuẩn mực.*
