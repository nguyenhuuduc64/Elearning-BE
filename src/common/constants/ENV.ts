// Thêm giá trị mặc định cho NODE_ENV
export default {
  Port: process.env.PORT || 3000,
  NodeEnv: process.env.NODE_ENV || "development", // THÊM DÒNG NÀY
};
