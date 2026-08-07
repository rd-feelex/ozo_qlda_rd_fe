export const STAGE_ORDER = ['A', 'B', 'C', 'D', 'E', 'F', 'G']

export const STATUS_OPTIONS = ['Chưa làm', 'Đang làm', 'Đã xong', 'Tạm dừng', 'Bỏ qua']

// Trạng thái của cả DỰ ÁN (khác STATUS_OPTIONS ở trên là trạng thái từng bước).
// Chỉ admin sửa được ở modal "Sửa thông tin dự án"; Tổng quan lọc theo giá trị này.
export const PROJECT_STATUS_OPTIONS = ['Đang hoạt động', 'Pending', 'Hoàn tất']

export const DEFAULT_PROJECT_STATUS = 'Đang hoạt động'

// Class CSS cho viên thuốc trạng thái dự án (xem styles/components/badge.css).
export const PROJECT_STATUS_CLASS: Record<string, string> = {
  'Đang hoạt động': 'pstatus-active',
  Pending: 'pstatus-pending',
  'Hoàn tất': 'pstatus-done',
}

// Loại sản phẩm
export const PRODUCT_TYPES = ['TBYT', 'Mỹ phẩm', 'TPBVSK', 'Thực phẩm thường', 'TPBS', 'Khác']

// Phân nhóm sản phẩm
export const PRODUCT_GROUPS = ['A1', 'A2', 'A3']

// Phân loại ngành hàng
export const PRODUCT_CATEGORIES = [
  'Bao cao su',
  'Gel bôi trơn',
  'Chăm sóc sức khỏe',
  'Dòng uống',
  'Up by Feelex',
]

export const PIC_DIRECTORY: [string, string][] = [
  ['Cao Huy Bình', 'RnD'],
  ['Phạm Khánh Ly', 'RnD'],
  ['Trần Thị Huệ', 'RnD'],
  ['Vũ Thị Lan', 'RnD'],
  ['Lê Thị Kim Tuyến', 'RnD'],
]

export const DEFAULT_DEPTS = [
  'BGĐ',
  'NCC',
  'PC',
  'PC-DV',
  'PP',
  'RD',
  'Sale',
  'TK',
]

