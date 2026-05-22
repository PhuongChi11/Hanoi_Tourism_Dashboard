import "./App.css";

function StatCard({ title, value }) {
  return (
    <div className="card">
      <h2>{value}</h2>
      <p>{title}</p>
    </div>
  );
}

function App() {
  return (
    <div className="container">
      <h1>Dashboard Du lịch Hà Nội</h1>
      <p className="intro">
        Theo dõi hoạt động du lịch thành phố Hà Nội
      </p>

      <div className="cards">
        <StatCard title="Khách du lịch mỗi năm" value="29 triệu" />
        <StatCard title="Điểm đến nổi bật" value="10+" />
        <StatCard title="Mùa cao điểm" value="Tháng 10 - 4" />
      </div>

      <div className="card1">
        <h2>Địa điểm du lịch nổi bật</h2>
        <ul>
            <li>Hồ Hoàn Kiếm - Đông khách</li>
            <li>Văn Miếu Quốc Tử Giám - Hoạt động bình thường</li>
            <li>Lăng Chủ tịch Hồ Chí Minh - Cần điều phối thêm</li>
            <li>Phố cổ Hà Nội - Đông khách</li>
        </ul>
      </div>

      <div className="card1">
        <h2>Trạng thái vận hành</h2>
        <p><b>Giao thông:</b> Ổn định</p>
        <p><b>Hướng dẫn viên:</b> Đủ nhân sự</p>
        <p><b>Cảnh báo:</b> Khu vực Hồ Hoàn Kiếm đang đông khách</p>

        <button onClick={() => alert("Đợi một chút")} className="button">Xem chi tiết</button>
      </div>
    </div>
  );
}

export default App;