import { checkToken, decodeToken } from "../helpers/jwtToken.js";
import { sequelize } from "../models/connect.js";
import initModels from "../models/init-models.js";

const model = initModels(sequelize);

export const protect = async (req, res, next) => {
    const { token } = req.headers; // Lấy token từ header

    // 1. Kiểm tra token hợp lệ
    const isToken = checkToken(token);
    if (!isToken) return res.status(400).json("Không đủ quyền");
    
    // 2. Giải mã token để lấy thông tin user
    const user = decodeToken(token);
    
    // 3. Kiểm tra user có tồn tại trong DB
    const userExist = await model.users.findOne({ where: { user_id: user.data.user_id } });
    
    // 4. Gắn thông tin user vào req.body
    req.body = {
        ...req.body,
        ...userExist.dataValues,
    };

    next(); // Cho phép request tiếp tục
};
