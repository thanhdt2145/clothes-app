export interface Address {
    id: number,
    fullName: string;
    phone: string;
    email: string;
    province: string;
    ward: string;
    detail: string;
    isDefault: boolean;
}

export const FAKE_ADDRESS = {
  id: 0,
  fullName: "Nguyễn Văn A",
  phone: "0901234567",
  email: "a@gmail.com",
  province: "Cần Thơ",
  ward: "Ninh Kiều",
  detail: "123 Nguyễn Trãi",
  isDefault: false
};

// export type Address = typeof FAKE_ADDRESS;
