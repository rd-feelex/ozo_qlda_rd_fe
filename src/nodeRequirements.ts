// YÊU CẦU "kết quả cần nhập" theo TỪNG BƯỚC (theo mã bước, dùng chung mọi dự án).
// Chỉ một số bước mới có yêu cầu — nguồn: QLDA_OZO-Feelex.xlsx (cột "Yêu cầu").
// Hiển thị trong form Kết quả (gộp Ghi chú + Đính kèm) để PIC biết cần nhập gì.
// Hỗ trợ nhiều dòng (\n) — form dùng white-space: pre-line để giữ xuống dòng.
export const NODE_REQUIREMENTS: Record<string, string> = {
  A1: '1. Thông tin chung về dự án (File thông tin sản phẩm hoặc mô tả tổng quan về dự án)\n2. Danh sách nguyên liệu order PP (nếu có)',
  B1: 'Xem Danh sách nguyên liệu order ở Bước A1.\nNếu không có => chuyển trạng thái Đã xong',
  B7: 'Thông tin order mẫu',
  B8: 'Thông tin tờ HDSD dự kiến',
  C2: 'Thông tin bao bì duyệt sản xuất (hình ảnh và chất liệu)',
  D2: 'Thông tin mẫu đạt để sản xuất',
  D3: 'Thông tin NCC được duyệt và quy cách sản xuất',
  E2: 'Ngày có số công bố',
  G1: 'TCCS và BOM',
  G3: 'Phê duyệt mở bán',
}

export function requirementOf(nodeId: string): string | undefined {
  return NODE_REQUIREMENTS[nodeId]
}
