# BẢN ĐẶC TẢ YÊU CẦU SẢN PHẨM (PRD): HỆ THỐNG TỰ ĐỘNG HÓA SỰ KIỆN ĐÀO TẠO KỸ THUẬT SỐ MEDENT EVENTFLOW

| Mục | Thông tin chi tiết |
|---|---|
| **Dự án** | MEDENT EventFlow (Hệ thống tự động hóa hành trình sự kiện đào tạo) |
| **Phiên bản** | 1.0 (Draft) |
| **Ngày cập nhật** | 27/05/2026 |
| **Chủ sản phẩm (Product Owner)** | Trưởng phòng Vận hành & Đào tạo MEDENT |
| **Bản sắc thương hiệu áp dụng** | Triết lý H.O.N.E.S.T; Màu chủ đạo `#AF1F24` & `#414141`; Phông chữ Montserrat & Inter |
| **Đối tượng áp dụng** | Chuỗi sự kiện Đào tạo AI 1 ngày và các hội thảo chuyên môn của MEDENT |
| **Trạng thái** | Draft – Chờ phê duyệt triển khai |

---

## 1. Tổng Quan Dự Án & Tầm Nhìn (Project Overview & Vision)

- **Tên dự án:** MEDENT EventFlow.
- **Tầm nhìn (Vision):** Xây dựng một hành trình trải nghiệm sự kiện đào tạo số hóa không chạm (Touchless & Automated Event Journey) cho khách hàng đối tác của MEDENT (Nha sĩ, Bác sĩ, Kỹ thuật viên). Tận dụng tối đa hệ sinh thái Google (Workspace, Drive, NotebookLM) và các kết nối webhook (Zalo OA, SMS Gateway, Antigravity Agent) để tự động hóa 100% các tác vụ lặp đi lặp lại từ khâu đăng ký, khảo sát đầu vào, điểm danh check-in, phân nhóm thực hành, gửi tài liệu, thu thập phản hồi, cho đến khâu cấp chứng nhận và chăm sóc sau đào tạo.
- **Mục tiêu chính:**
    1. **Tối ưu hóa nguồn lực vận hành:** Giảm 90% thời gian xử lý thủ công của Ban tổ chức (gom dữ liệu, gửi email xác nhận, in thẻ tên, chia nhóm, chấm điểm khảo sát).
    2. **Nâng cao trải nghiệm học viên:** Tạo cảm giác chuyên nghiệp, cá nhân hóa thông qua các tin nhắn tự động tức thời trên Zalo/Email và quy trình check-in quét QR siêu tốc.
    3. **Đồng bộ hóa dữ liệu thông suốt:** Dữ liệu học viên từ lúc đăng ký đến kết quả học tập được lưu trữ tập trung trên CRM/Sheets để phục vụ cho các chiến dịch CSKH và bán thiết bị sau sự kiện.

---

## 2. Bối Cảnh & Vấn Đề (Context & Problems)

Tại các khóa đào tạo định kỳ của MEDENT (ví dụ: Khóa học *"Ứng dụng AI theo đặc thù công việc & sản phẩm"* dành cho 25 học viên), Ban tổ chức (BTC) hiện đang gặp các điểm nghẽn vận hành sau:
- **Xử lý đăng ký và xác nhận thủ công:** Nhân sự BTC phải sao chép dữ liệu từ Google Forms sang danh sách Excel, gửi email xác nhận thủ công, và gọi điện nhắc nhở từng học viên tham gia.
- **Quy trình Check-in và chia nhóm chậm trễ:** Vào ngày diễn ra sự kiện, việc tìm tên trên giấy để ký nhận gây tắc nghẽn tại quầy đón tiếp. Việc chia 5 nhóm thực hành theo phòng ban và trình độ AI (để đảm bảo tính cân bằng) tốn nhiều thời gian tính toán thủ công bằng Excel.
- **Khảo sát đầu vào và chuẩn bị tài liệu rời rạc:** Việc thu thập khảo sát AI Readiness (Đo lường mức độ tiếp cận AI) để giảng viên điều chỉnh giáo án bị chậm do học viên quên làm hoặc BTC không kịp tổng hợp số liệu trước giờ G. Việc cấp thư mục tài liệu thực hành (Google Drive, NotebookLM) cho từng nhóm/nhân sự được làm thủ công bằng cách share link qua Zalo nhóm.
- **Đánh giá cuối buổi & Cấp chứng nhận chậm trễ:** Việc khảo sát ý kiến học viên bằng giấy hoặc Google Form không được đo lường tức thì. Quy trình thiết kế, điền tên và xuất file PDF Chứng chỉ hoàn thành (Certificate of Completion) thường mất từ 3-5 ngày làm việc sau sự kiện mới gửi được tới học viên.

---

## 3. Triết Lý H.O.N.E.S.T Trong Tự Động Hóa Sự Kiện

Hệ thống MEDENT EventFlow được thiết kế dựa trên các giá trị cốt lõi:

*   **Honest (Trung thực):** Đảm bảo tính trung thực trong việc đo lường sự tham gia và phản hồi. Điểm danh check-in bằng mã QR độc bản của từng học viên. Các ý kiến phản hồi cuối khóa được ghi nhận khách quan để cải tiến chất lượng giảng dạy.
*   **Opportunity (Cơ hội):** Tạo cơ hội cho học viên trải nghiệm trực tiếp thế nào là một "Quy trình tự động hóa thực tế" ngay từ lúc họ đăng ký tham gia khóa học AI của MEDENT.
*   **Need (Nhu cầu):** Tập trung giải quyết đúng các nhu cầu thiết thực của học viên: nhận tài liệu nhanh chóng, biết rõ vị trí chỗ ngồi/bàn thực hành, nhận chứng chỉ ngay khi kết thúc khóa học mà không phải chờ đợi.
*   **Efficiency (Hiệu quả):** Áp dụng triệt để nguyên tắc: *"Dữ liệu không đi qua tay người nếu có thể tự động hóa"*. Tối ưu hóa thời gian của ban tổ chức để họ tập trung hỗ trợ học viên trực tiếp.
*   **Solutions (Giải pháp):** Đóng gói quy trình sự kiện thành một giải pháp phần mềm tự động hóa mẫu để MEDENT có thể chuyển giao công nghệ này cho chính các phòng khám nha khoa đối tác khi họ muốn tự tổ chức hội thảo khách hàng.
*   **Trust / Together (Đồng hành):** Xây dựng lòng tin với đối tác nha sĩ bằng sự chăm sóc chu đáo, chuyên nghiệp, thông tin rõ ràng xuyên suốt hành trình trước - trong - sau sự kiện.

---

## 4. Bản Đồ Hành Trình Trải Nghiệm Học Viên (User Journey Map)

```mermaid
sequenceDiagram
    autonumber
    actor HV as Học viên (Nha sĩ / NV)
    actor System as Hệ thống EventFlow
    actor BTC as Ban Tổ Chức (MEDENT)

    Note over HV, System: Giai đoạn 1: Đăng ký & Chuẩn bị
    HV->>System: Điền thông tin Đăng ký (Landing Page / Form)
    activate System
    System->>System: Ghi nhận Sheets & Tạo QR Code check-in
    System-->>HV: Gửi Email xác nhận + Lịch hẹn Calendar + Mã QR
    System-->>HV: Gửi Tin nhắn Zalo xác nhận đăng ký thành công
    deactivate System

    Note over HV, System: Giai đoạn 2: Khảo sát & Nhắc nhở (D-3 đến D-1)
    System->>HV: Gửi Zalo/Email yêu cầu làm khảo sát đầu vào (AI Readiness)
    HV->>System: Hoàn tất khảo sát đầu vào
    System->>System: Tự động phân loại trình độ & Gợi ý chia nhóm/bàn
    System->>BTC: Báo cáo dashboard phân tích trình độ học viên trước sự kiện
    System->>HV: Gửi Zalo nhắc hẹn trước 1 ngày (Đính kèm QR Code check-in)

    Note over HV, System: Giai đoạn 3: Ngày diễn ra Sự kiện (Check-in & Học tập)
    HV->>BTC: Trình mã QR Code tại quầy đón tiếp
    BTC->>System: Quét QR bằng điện thoại / iPad
    activate System
    System->>System: Cập nhật trạng thái "Đã tham gia" & Kích hoạt chia nhóm
    System-->>HV: Gửi Zalo: "Chào mừng! Bạn ngồi Bàn X. Link tài liệu thực hành: [Link]"
    deactivate System

    Note over HV, System: Giai đoạn 4: Kết thúc & Chăm sóc sau Sự kiện
    BTC->>System: Kích hoạt Lệnh kết thúc sự kiện
    System->>HV: Gửi Zalo/Email yêu cầu Đánh giá Phản hồi cuối khóa (Feedback Form)
    HV->>System: Hoàn tất Form đánh giá phản hồi
    activate System
    System->>System: Tổng hợp điểm đánh giá của lớp học
    System->>System: Tự động vẽ tên vào template Chứng chỉ & Xuất PDF
    System-->>HV: Gửi Email/Zalo chứa file PDF Chứng chỉ hoàn thành
    System-->>HV: Gửi Link tham gia Nhóm hỗ trợ 30 ngày (Zalo Group)
    deactivate System
```

---

## 5. Đặc Tả Tính Năng Hệ Thống (Functional Specifications)

### 5.1. Module 1: Đăng ký & Xác nhận Tự động (Registration & Confirmation Engine)
- **Kênh Đăng ký:** Tích hợp Landing Page sự kiện hoặc Google Forms. Thu thập các trường thông tin: Họ tên, Số điện thoại (bắt buộc để gửi Zalo), Email, Tên phòng khám/nha khoa, Bộ phận công tác, Mức độ sử dụng AI hiện tại (Scale 1-5).
- **Quy trình tự động hóa:**
    1. **Tạo mã định danh khách hàng:** Hệ thống tự động tạo mã ID duy nhất cho từng lượt đăng ký và tạo link ảnh QR Code cá nhân lưu trên Google Drive.
    2. **Gửi Email Xác nhận (Gmail API / Google AppScript):**
        - Sử dụng email template thiết kế theo chuẩn thương hiệu MEDENT (Montserrat font, Logo MEDENT, màu đỏ chủ đạo `#AF1F24`).
        - Nội dung email cá nhân hóa (gọi đúng tên học viên), đính kèm file Lịch hẹn (`.ics`) để tự động thêm vào Google Calendar của học viên và hình ảnh mã QR check-in.
    3. **Gửi Tin nhắn Zalo OA (Zalo Webhook):**
        - Soạn tin nhắn Zalo theo cấu trúc chuẩn (xem chi tiết ở Module Tin nhắn): Tiêu đề, Kính gửi, Thời gian, Địa điểm, Mã QR truy cập.

### 5.2. Module 2: Khảo sát & Chia Nhóm Thông Minh (Assessment & Auto-grouping)
- **Khảo sát đầu vào (D-3):** Tự động gửi link khảo sát mức độ hiểu biết về AI trước sự kiện 3 ngày.
- **Thuật toán chia nhóm tự động (Auto-grouping Algorithm):**
    - Chạy trên Google Sheets (AppScript) hoặc Antigravity Workflow.
    - **Tiêu chí chia nhóm:** 25 học viên sẽ được chia thành 5 nhóm (mỗi nhóm 5 người) đảm bảo:
        - Phân chia đều theo phòng ban (Ví dụ: Tránh việc 1 nhóm toàn nhân viên Kinh doanh hoặc toàn nhân viên CSKH).
        - Phân bổ đều mức độ sử dụng AI (Mỗi nhóm có ít nhất 1 thành viên đạt điểm AI Readiness cao làm trưởng nhóm, các thành viên còn lại có điểm trung bình hoặc thấp để hỗ trợ nhau).
    - Kết quả chia nhóm được chốt trước sự kiện 24 giờ và ghi nhận số Bàn (từ Bàn 1 đến Bàn 5).

### 5.3. Module 3: Điểm danh Siêu tốc & Chào mừng (Instant Check-in & Table Assignment)
- **Ứng dụng check-in cho BTC:**
    - Sử dụng giao diện web di động đơn giản để quét mã QR (hoặc nhập nhanh SĐT).
    - Khi quét thành công QR của học viên:
        - Trạng thái trên Google Sheets đổi từ `Registered` sang `Attended`.
        - Thời gian check-in thực tế được ghi nhận tự động.
- **Kích hoạt luồng tin nhắn chào mừng (Instant Welcome Trigger):**
    - Hệ thống ngay lập tức gửi tin nhắn Zalo/SMS cho học viên:
      > *"Chào mừng Bác sĩ [Tên Bác Sĩ] đến với buổi đào tạo MEDENT AI! Vị trí của bác sĩ là **Bàn số [X]** (Nhóm [Tên Nhóm]). Vui lòng truy cập thư mục tài liệu thực hành dành riêng cho nhóm tại đây: [Link Google Drive/NotebookLM]. Chúc bác sĩ có một ngày học tập hiệu quả!"*

### 5.4. Module 4: Đóng Khóa Học & Cấp Chứng chỉ Tức thì (Closing & Instant Certification)
- **Khảo sát phản hồi cuối khóa:**
    - Cuối ngày học (17:00), giảng viên chiếu slide chứa QR Code khảo sát ý kiến đóng góp hoặc hệ thống tự động bắn link khảo sát qua Zalo học viên.
- **Tự động hóa sinh Chứng chỉ (Certificate Generator):**
    - Ngay khi học viên nhấn nút "Gửi" trên Form phản hồi:
      1. Hệ thống sử dụng thư viện vẽ ảnh (hoặc Google Slides API) lấy template Chứng chỉ gốc của MEDENT.
      2. Chèn các thông tin cá nhân hóa: **Họ tên học viên**, **Nội dung khóa học**, **Ngày cấp chứng nhận**.
      3. Xuất file dưới định dạng PDF chất lượng cao.
      4. Lưu trữ file PDF vào thư mục riêng của học viên trên Google Drive.
      5. Gửi email kèm đính kèm file PDF Chứng chỉ cho học viên.
      6. Gửi tin nhắn Zalo kèm đường link tải Chứng chỉ số.
- **Follow-up tự động:** Gửi kèm lời mời tham gia nhóm hỗ trợ chuyên môn 30 ngày sau khóa học trên Zalo và thông tin các sự kiện/sản phẩm thiết bị tiếp theo của MEDENT.

---

## 6. Mô Hình Kiến Trúc Kết Nối (System Integration Architecture)

Quy trình tự động hóa được xây dựng dựa trên kết nối không dây giữa các công cụ thông qua webhook và API:

```mermaid
flowchart TD
    subgraph Kênh_Đăng_Ký
        A[Landing Page / Form Đăng Ký]
    end

    subgraph Trung_Tâm_Xử_Lý_Dữ_Liệu
        B[Google Sheets CRM & AppScript]
        C[Google Drive Storage]
    end

    subgraph Hệ_Thống_AI_và_Agent
        D[Antigravity Automation Workflow]
        E[NotebookLM Group Workspace]
    end

    subgraph Cổng_Giao_Tiếp
        F[Gmail API]
        G[Zalo OA Gateway]
    end

    subgraph Ngày_Sự_Kiện
        H[App quét QR Check-in]
    end

    A -->|1. Submit info| B
    B -->|2. Tạo QR & Folder| C
    B -->|3. Trigger tin nhắn| F
    B -->|3. Trigger tin nhắn| G
    B -->|4. Push data học viên| D
    D -->|5. Cấu trúc tài liệu nhóm| E
    H -->|6. Scan check-in| B
    B -->|7. Gửi vị trí bàn học| G
    B -->|8. Form phản hồi & Cấp Certificate PDF| F
    B -->|8. Form phản hồi & Cấp Certificate PDF| G

    style B fill:#af1f24,stroke:#333,color:#fff
    style D fill:#414141,stroke:#333,color:#fff
```

---

## 7. Thiết Kế Mẫu Tin Nhắn Zalo Chuyên Nghiệp (Zalo Message Templates)

Tuân thủ đúng quy định và phong cách soạn thảo tin nhắn Zalo chuyên nghiệp:

### 7.1. Tin nhắn xác nhận đăng ký thành công
```markdown
[MEDENT ACADEMY] XÁC NHẬN ĐĂNG KÝ THÀNH CÔNG 🎉

Kính gửi: Bác sĩ {{Ho_Ten}}

MEDENT xin trân trọng xác nhận bác sĩ đã đăng ký thành công khóa đào tạo chuyên sâu:
"ỨNG DỤNG AI THEO ĐẶC THÙ CÔNG VIỆC & SẢN PHẨM"

- Thời gian: 08:30 – 17:30 | Thứ Bảy, Ngày {{Ngay_Dien_Ra}}
- Địa điểm: Văn phòng MEDENT Hà Nội, {{Dia_Chi}}
- Mã QR check-in của bác sĩ: {{Link_QR_Code}}

*Lưu ý: Bác sĩ vui lòng lưu lại mã QR trên để thực hiện check-in nhanh tại quầy tiếp đón.

Trân trọng,
Ban tổ chức MEDENT Academy
Hotline hỗ trợ: 090XXXXXXX
```

### 7.2. Tin nhắn nhắc hẹn trước sự kiện (D-1)
```markdown
[MEDENT ACADEMY] NHẮC HẸN KHÓA ĐÀO TẠO AI 📅

Kính gửi: Bác sĩ {{Ho_Ten}}

Chỉ còn 24 giờ nữa, khóa đào tạo "ỨNG DỤNG AI THEO ĐẶC THÙ CÔNG VIỆC & SẢN PHẨM" sẽ chính thức bắt đầu.

- Thời gian đón khách: 08:00 – 08:30 ngày mai
- Bàn thực hành dự kiến của bác sĩ: BÀN SỐ {{So_Ban}}
- Mã QR check-in của bác sĩ: {{Link_QR_Code}}

*Để khóa học thực hành đạt hiệu quả cao nhất, bác sĩ vui lòng:
1. Mang theo laptop cá nhân đã sạc đầy pin.
2. Hoàn tất khảo sát mức độ tiếp cận AI tại link: {{Link_Khao_Sat}}

MEDENT rất hân hạnh được đồng hành cùng bác sĩ vào ngày mai!
```

---

## 8. Kế Hoạch Quản Trị Rủi Ro (Risk Management)

| Mã rủi ro | Mô tả rủi ro | Mức độ ảnh hưởng | Giải pháp giảm thiểu |
|---|---|---|---|
| **R1** | Email gửi mã QR check-in rơi vào hộp thư rác (Spam/Junk mail) của học viên. | **Trung bình** | Sử dụng đồng thời kênh Zalo OA / tin nhắn SMS để gửi mã QR check-in trực tiếp vào số điện thoại. |
| **R2** | Học viên đến sự kiện nhưng điện thoại không mở được mã QR, hoặc mã QR bị lỗi không quét được. | **Thấp** | Trang bị tính năng tìm kiếm và check-in thủ công bằng Số điện thoại/Họ tên trên App check-in của BTC tại quầy. |
| **R3** | Hệ thống in/sinh Chứng chỉ PDF bị quá tải hoặc lỗi vẽ tên khi 25 học viên cùng gửi form phản hồi một lúc cuối buổi. | **Trung bình** | Sử dụng hàng đợi xử lý (Queue mechanism) trong AppScript/Workflow để xử lý tuần tự. Gửi email chứng chỉ sau đó tối đa 15 phút thay vì yêu cầu tải về trực tiếp lập tức tại trang web. |
| **R4** | Lỗi kết nối mạng tại khu vực check-in khiến việc đồng bộ danh sách Sheets bị gián đoạn. | **Cao** | Thiết kế App check-in có chế độ lưu trữ cục bộ (Offline Mode) và tự động đồng bộ lên Google Sheets ngay khi có kết nối mạng trở lại. |

---

## 9. Tiêu Chí Nghiệm Thu Hệ Thống (Acceptance Criteria)

- **AC-1:** Ghi nhận đăng ký thành công trên Google Sheets trong vòng $\le 2$ giây kể từ khi học viên nhấn gửi Form đăng ký.
- **AC-2:** Học viên nhận được cả Email và Tin nhắn Zalo xác nhận trong vòng $\le 5$ phút sau khi đăng ký thành công.
- **AC-3:** Quy trình check-in quét QR tại quầy đón tiếp diễn ra trong vòng $\le 3$ giây/học viên (gồm thời gian quét và cập nhật trạng thái trên Sheets).
- **AC-4:** Học viên nhận được tin nhắn chào mừng chỉ định số Bàn thực hành ngay khi trạng thái check-in được cập nhật thành công.
- **AC-5:** Chứng chỉ hoàn thành PDF được tạo ra chính xác tên học viên và gửi tới hòm thư cá nhân trong vòng $\le 5$ phút sau khi hoàn tất form khảo sát ý kiến phản hồi cuối khóa.

---
*Tài liệu đặc tả quy trình tự động hóa này được xây dựng nhằm hiện thực hóa mục tiêu chuyển đổi số quy trình vận hành và tối ưu hóa trải nghiệm khách hàng tại MEDENT.*
