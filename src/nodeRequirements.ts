// YÊU CẦU "kết quả cần nhập" theo TỪNG BƯỚC (theo mã bước, dùng chung mọi dự án).
// Chỉ một số bước mới có yêu cầu — nguồn: QLDA_OZO-Feelex.xlsx (cột "Yêu cầu").
// Hiển thị trong form Kết quả (gộp Ghi chú + Đính kèm) để PIC biết cần nhập gì.
export const NODE_REQUIREMENTS: Record<string, string> = {
  B7: 'Thông tin order mẫu',
  B8: 'Thông tin tờ HDSD dự kiến',
  C2: 'Thông tin bao bì duyệt sản xuất (hình ảnh và chất liệu)',
  D2: 'Thông tin mẫu đạt',
  D3: 'Thông tin NCC được duyệt và quy cách sản xuất',
  E2: 'Ngày có số công bố',
  G1: 'TCCS và BOM',
  G3: 'Phê duyệt mở bán',
}

export function requirementOf(nodeId: string): string | undefined {
  return NODE_REQUIREMENTS[nodeId]
}
