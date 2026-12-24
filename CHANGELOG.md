# Nhật ký thay đổi

## v1.2.1 (versionCode 121)
- **WebUI đa ngôn ngữ (5 ngôn ngữ):** Hỗ trợ đầy đủ **Tiếng Việt (`vi`), English (`en`), Русский (`ru`), 简体中文 (`zh`), 繁體中文 (`zh-TW`)** qua `webroot/i18n.js` (tự nhận ngôn ngữ hệ thống + chuyển nhanh trong WebUI).

## v1.2 (versionCode 120)
- **Xóa hẳn cơ chế dừng dịch vụ phụ (`extra_services`):** Không còn dừng `vivo-vperf-hal-1-0`, `vendor.perfservice`, `vendor.vivoperfservice` hay `android.thermal-hal` — giữ nguyên perf-lock của Qualcomm/vivo cho game & benchmark và hết sạch lỗi `IVPerf::tryGetService failed!` trên logcat.
- **Giảm 8× CPU nền của daemon:** Giãn chu kỳ vòng lặp từ `1s` → `10s` (`INTERVAL=10`) và thay toàn bộ vòng quét `/proc/[0-9]*` bằng `pidof` / `busybox pgrep` (CPU nền tụt từ `1,4%` xuống `~0,17%` của 1 nhân).
- **Tự đồng bộ lại `perf_game_list` sau `restart_gamewatch`:** Tự gọi `gamecube_z9_cn/gc_ctl.sh sync` sau 4 giây khi khởi động lại `com.vivo.gamewatch` để không bị ghi đè mất danh sách game Game Space.

## v1.1 (versionCode 110)
- Thêm `updateJson` để SukiSU / KernelSU tự hiện nút **Cập nhật** khi có bản mới.
- Không thay đổi chức năng so với bản trước.

Các bản cũ hơn: xem mục [Releases](https://github.com/Haicu256/thermal_killer_z9_cn/releases).
