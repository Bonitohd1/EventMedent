/**
 * GOOGLE APPS SCRIPT: ĐỒNG BỘ DATA KHÁCH HÀNG TỪ WEB LANDING PAGE VÀ EVENTFLOW VÀO GOOGLE SHEET
 * 
 * HƯỚNG DẪN TRIỂN KHAI:
 * 1. Mở Google Sheet của bạn: https://docs.google.com/spreadsheets/d/1_7JI2ByUWRgqFXPNkUmI1aBGjugR74JMVTZmUbE7tmI/edit
 * 2. Trên thanh menu, chọn: Tiện ích mở rộng (Extensions) -> Apps Script.
 * 3. Xóa hết code mặc định trong file Code.gs và dán toàn bộ đoạn code dưới đây vào.
 * 4. Nhấn nút "Lưu dự án" (Biểu tượng đĩa mềm).
 * 5. Nhấn nút "Triển khai" (Deploy) -> "Triển khai mới" (New deployment).
 * 6. Chọn loại triển khai là: "Ứng dụng web" (Web app).
 * 7. Thiết lập thông tin cấu hình:
 *    - Mô tả: Đồng bộ dữ liệu MEDENT Event & Landing Page
 *    - Thực thi dưới danh nghĩa: "Tôi" (Chính tài khoản của bạn)
 *    - Ai có quyền truy cập: "Mọi người" (Anyone) - BẮT BUỘC để web có thể gửi dữ liệu lên.
 * 8. Nhấn nút "Triển khai". Google sẽ yêu cầu "Ủy quyền truy cập" (Authorize access). Hãy cấp quyền đầy đủ.
 * 9. Copy URL ứng dụng web được tạo ra (có đuôi /exec) và dán vào phần "Cấu hình Google Sheet" trên web quản trị.
 */

// Cấu hình CORS và phản hồi JSON
function getResponseHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

// Xử lý preflight request (CORS) từ trình duyệt
function doOptions(e) {
  return ContentService.createTextOutput(JSON.stringify({status: "CORS ready"}))
                       .setMimeType(ContentService.MimeType.JSON)
                       .setHeader("Access-Control-Allow-Origin", "*");
}

// Hàm xử lý khi Web gửi dữ liệu lên (POST)
function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var params = JSON.parse(e.postData.contents);
    var type = params.type || "booking"; // default to booking for landing page backward compatibility
    
    if (type === "booking") {
      var sheet = ss.getSheetByName("Đăng ký Khám") || ss.insertSheet("Đăng ký Khám");
      // Đọc hàng tiêu đề hiện tại ở dòng 1
      var headers = sheet.getRange(1, 1, 1, 6).getValues()[0];
      
      // Nếu bảng chưa có tiêu đề, tự động tạo dòng tiêu đề chuẩn
      if (headers[0] === "") {
        headers = ["Họ và tên", "Số điện thoại", "Tình trạng răng", "Ngày khám", "Địa chỉ", "Ghi chú"];
        sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
        sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#AF1F24").setFontColor("#FFFFFF");
      }
      
      // Tạo mảng dữ liệu trống tương ứng số cột tiêu đề
      var rowData = new Array(headers.length).fill("");
      
      // Ánh xạ dữ liệu nhận từ Form vào các cột tương ứng theo tên tiêu đề
      var mapping = {
        "Họ và tên": params.name || "",
        "Số điện thoại": params.phone || "",
        "Tình trạng răng": params.condition || "",
        "Ngày khám": params.date || "",
        "Địa chỉ": params.address || "",
        "Ghi chú": params.note || ""
      };
      
      // Điền dữ liệu đúng cột
      for (var i = 0; i < headers.length; i++) {
        var headerName = headers[i].toString().trim();
        if (mapping.hasOwnProperty(headerName)) {
          rowData[i] = mapping[headerName];
        }
      }
      
      // Thêm dòng mới vào Google Sheet
      sheet.appendRow(rowData);
      
      var result = {
        status: "success",
        message: "Đồng bộ dữ liệu khách hàng đăng ký khám thành công!",
        data: mapping
      };
      
      return ContentService.createTextOutput(JSON.stringify(result))
                           .setMimeType(ContentService.MimeType.JSON)
                           .setHeader("Access-Control-Allow-Origin", "*");
                           
    } else if (type === "event_register") {
      var sheet = ss.getSheetByName("Đăng ký Sự kiện") || ss.insertSheet("Đăng ký Sự kiện");
      var headers = sheet.getRange(1, 1, 1, 10).getValues()[0];
      
      if (headers[0] === "") {
        headers = ["ID", "Họ và tên", "Số điện thoại", "Email", "Phòng khám", "Bộ phận", "Mức độ AI", "Trạng thái", "Bàn", "Thời gian checkin"];
        sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
        sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#AF1F24").setFontColor("#FFFFFF");
      }
      
      // Check if phone already exists
      var data = sheet.getDataRange().getValues();
      var phoneColIdx = headers.indexOf("Số điện thoại");
      var exists = false;
      if (phoneColIdx !== -1) {
        for (var r = 1; r < data.length; r++) {
          if (data[r][phoneColIdx].toString().trim() === params.phone.toString().trim()) {
            exists = true;
            break;
          }
        }
      }
      
      if (exists) {
        return ContentService.createTextOutput(JSON.stringify({
          status: "error",
          message: "Số điện thoại này đã được đăng ký sự kiện trước đó!"
        })).setMimeType(ContentService.MimeType.JSON)
           .setHeader("Access-Control-Allow-Origin", "*");
      }
      
      var rowData = new Array(headers.length).fill("");
      var mapping = {
        "ID": params.id || "",
        "Họ và tên": params.name || "",
        "Số điện thoại": params.phone || "",
        "Email": params.email || "",
        "Phòng khám": params.clinic || "",
        "Bộ phận": params.dept || "",
        "Mức độ AI": params.level || "",
        "Trạng thái": params.status || "Registered",
        "Bàn": params.table || "",
        "Thời gian checkin": params.checkinTime || "-"
      };
      
      for (var i = 0; i < headers.length; i++) {
        var headerName = headers[i].toString().trim();
        if (mapping.hasOwnProperty(headerName)) {
          rowData[i] = mapping[headerName];
        }
      }
      sheet.appendRow(rowData);
      
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Đồng bộ đăng ký học viên thành công!",
        data: mapping
      })).setMimeType(ContentService.MimeType.JSON)
         .setHeader("Access-Control-Allow-Origin", "*");
         
    } else if (type === "event_checkin") {
      var sheet = ss.getSheetByName("Đăng ký Sự kiện") || ss.insertSheet("Đăng ký Sự kiện");
      var headers = sheet.getRange(1, 1, 1, 10).getValues()[0];
      
      if (headers[0] === "") {
        headers = ["ID", "Họ và tên", "Số điện thoại", "Email", "Phòng khám", "Bộ phận", "Mức độ AI", "Trạng thái", "Bàn", "Thời gian checkin"];
        sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
        sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#AF1F24").setFontColor("#FFFFFF");
      }
      
      var data = sheet.getDataRange().getValues();
      var phoneColIdx = headers.indexOf("Số điện thoại");
      var statusColIdx = headers.indexOf("Trạng thái");
      var checkinTimeColIdx = headers.indexOf("Thời gian checkin");
      var tableColIdx = headers.indexOf("Bàn");
      
      var foundRow = -1;
      if (phoneColIdx !== -1) {
        for (var r = 1; r < data.length; r++) {
          if (data[r][phoneColIdx].toString().trim() === params.phone.toString().trim()) {
            foundRow = r + 1; // 1-based index and account for headers
            break;
          }
        }
      }
      
      if (foundRow !== -1) {
        // Cập nhật trạng thái check-in
        if (statusColIdx !== -1) {
          sheet.getRange(foundRow, statusColIdx + 1).setValue(params.status || "Attended");
        }
        if (checkinTimeColIdx !== -1) {
          sheet.getRange(foundRow, checkinTimeColIdx + 1).setValue(params.checkinTime || "");
        }
        if (tableColIdx !== -1 && params.table) {
          sheet.getRange(foundRow, tableColIdx + 1).setValue(params.table);
        }
        
        return ContentService.createTextOutput(JSON.stringify({
          status: "success",
          message: "Check-in thành công trên Google Sheet!",
          phone: params.phone
        })).setMimeType(ContentService.MimeType.JSON)
           .setHeader("Access-Control-Allow-Origin", "*");
      } else {
        // Nếu số điện thoại chưa đăng ký, tự động thêm dòng mới check-in vãng lai
        var rowData = new Array(headers.length).fill("");
        var mapping = {
          "ID": params.id || "M" + data.length,
          "Họ và tên": params.name || "Khách mời vãng lai",
          "Số điện thoại": params.phone || "",
          "Email": params.email || "",
          "Phòng khám": params.clinic || "",
          "Bộ phận": params.dept || "Chưa chọn",
          "Mức độ AI": params.level || "0",
          "Trạng thái": params.status || "Attended",
          "Bàn": params.table || "1",
          "Thời gian checkin": params.checkinTime || ""
        };
        
        for (var i = 0; i < headers.length; i++) {
          var headerName = headers[i].toString().trim();
          if (mapping.hasOwnProperty(headerName)) {
            rowData[i] = mapping[headerName];
          }
        }
        sheet.appendRow(rowData);
        
        return ContentService.createTextOutput(JSON.stringify({
          status: "success",
          message: "Học viên vãng lai đã check-in thành công và được ghi nhận trên Google Sheet!",
          data: mapping
        })).setMimeType(ContentService.MimeType.JSON)
           .setHeader("Access-Control-Allow-Origin", "*");
      }
    } else if (type === "test") {
      var details = ss.getSheets().map(function(s) { 
        return s.getName() + " (" + s.getLastRow() + " dòng)"; 
      }).join(", ");
      
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        message: "Kiểm tra kết nối Google Sheet thành công!",
        total: ss.getSheets().length,
        details: details
      })).setMimeType(ContentService.MimeType.JSON)
         .setHeader("Access-Control-Allow-Origin", "*");
    }
  } catch (error) {
    var errResult = {
      status: "error",
      message: "Lỗi xử lý server Apps Script: " + error.toString()
    };
    
    return ContentService.createTextOutput(JSON.stringify(errResult))
                         .setMimeType(ContentService.MimeType.JSON)
                         .setHeader("Access-Control-Allow-Origin", "*");
  }
}

// Hàm lấy dữ liệu (GET)
function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var type = (e && e.parameter && e.parameter.type) || "booking";
    var sheetName = (type === "event") ? "Đăng ký Sự kiện" : "Đăng ký Khám";
    var sheet = ss.getSheetByName(sheetName);
    
    if (!sheet) {
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        total: 0,
        message: "Không tìm thấy sheet: " + sheetName,
        data: []
      })).setMimeType(ContentService.MimeType.JSON)
         .setHeader("Access-Control-Allow-Origin", "*");
    }
    
    var data = sheet.getDataRange().getValues();
    if (data.length <= 1) {
      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        total: 0,
        data: []
      })).setMimeType(ContentService.MimeType.JSON)
         .setHeader("Access-Control-Allow-Origin", "*");
    }
    
    var headers = data[0];
    var rows = [];
    
    for (var i = 1; i < data.length; i++) {
      var row = {};
      for (var j = 0; j < headers.length; j++) {
        row[headers[j]] = data[i][j];
      }
      rows.push(row);
    }
    
    var result = {
      status: "success",
      total: rows.length,
      data: rows
    };
    
    return ContentService.createTextOutput(JSON.stringify(result))
                         .setMimeType(ContentService.MimeType.JSON)
                         .setHeader("Access-Control-Allow-Origin", "*");
  } catch (error) {
    var errResult = {
      status: "error",
      message: "Lỗi lấy dữ liệu: " + error.toString()
    };
    
    return ContentService.createTextOutput(JSON.stringify(errResult))
                         .setMimeType(ContentService.MimeType.JSON)
                         .setHeader("Access-Control-Allow-Origin", "*");
  }
}
