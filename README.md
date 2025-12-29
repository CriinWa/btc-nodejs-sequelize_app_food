-   1 - Mở docker
-   2 - Mở table plus
-   3 - Tạo database với trong table plus: name: Host: localhost; port: 3306; User: root; pass: 1234; -> Connect
-   4 - Chuột phải Tables => import => From SQL dump.. => select file **db_appfood.sql**
-   5 - Chạy server: npm install -> npm start
-   6 - Import file **Sequelize_app_food.postman_collection.json** vào Postman

# XỬ LÝ LIKE NHÀ HÀNG

### Xử lý like nhà hàng (like, unlike)

POST: http://localhost:8080/restaurant/likeAndDisLike

### Lấy danh sách like theo nhà hàng

GET: http://localhost:8080/restaurant/getLikeOfRestaurant/:res_id

### Lấy danh sách like theo user

GET: http://localhost:8080/restaurant/getLikeOfUser/:user_id

# XỬ LÝ ĐÁNH GIÁ NHÀ HÀNG

### Xử lý thêm đánh giá

POST: http://localhost:8080/restaurant/addRate

### Lấy danh sách đánh giá theo nhà hàng

GET: http://localhost:8080/restaurant/getRateOfRestaurant/:res_id

### Lấy danh sách đánh giá theo user

GET: http://localhost:8080/restaurant/getRateOfUser/:user_id

# XỬ LÝ USER ĐẶT MÓN

### Đặt món

POST: http://localhost:8080/user/order/:food_id
