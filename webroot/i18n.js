(function (root) {
  "use strict";

  var SUPPORTED_LANGS = ["vi", "en", "ru", "zh", "zh-TW"];
  var VALID_PREFS = ["auto", "vi", "en", "ru", "zh", "zh-TW"];

  var LANG_META = {
    vi: { code: "vi", nativeName: "Tiếng Việt" },
    en: { code: "en", nativeName: "English" },
    ru: { code: "ru", nativeName: "Русский" },
    zh: { code: "zh", nativeName: "简体中文" },
    "zh-TW": { code: "zh-TW", nativeName: "繁體中文" }
  };

  var TRANSLATIONS = {
    vi: {
      langButton: "Ngôn ngữ: Tiếng Việt",
      langModalTitle: "Chọn ngôn ngữ",
      langAutoTitle: "Tự động (Theo hệ thống)",
      langAutoSub: "Phát hiện: {lang} ({locale})",
      langAutoSubNoLocale: "Phát hiện: {lang}",
      langClose: "Đóng",
      statusOnTitle: "ĐANG BẬT · Tắt bóp nhiệt",
      statusOnSub: "{model} · Daemon PID {pid}",
      statusOffTitle: "ĐANG TẮT · Đã trả zin 100%",
      statusOffSub: "{model} · Bấm nút bên phải để bật",
      powerBtnOn: "Đang BẬT",
      powerBtnOff: "Đang TẮT",
      liveTitle: "Thông số trực tiếp",
      liveAuto3s: "Tự cập nhật 3s",
      metricBattery: "Pin",
      metricSkin: "Mặt lưng (Skin)",
      metricShell: "Vỏ game (Shell)",
      metricCpu0: "CPU Cụm 0",
      metricCpu4: "CPU Cụm 4",
      metricCpu7: "CPU Cụm 7",
      cpuCapLabel: "trần {freq}",
      metricGpu: "GPU Adreno 720",
      gpuSubFmt: "tải {busy}% · {mode}",
      gpuModeLocked: "Đang khóa trần",
      gpuModeAuto: "Tự động",
      metricThermalSys: "Hệ thống nhiệt",
      teLabel: "TE: {state}",
      teStopped: "Đã dừng",
      teRunning: "Đang chạy",
      flaTfaFmt: "FLA={fla} · TFA={tfa}",
      stateOn: "BẬT",
      stateOff: "TẮT",
      btnRefresh: "Làm mới ngay",
      btnReset: "Khôi phục mặc định",
      lockSectionTitle: "Khóa cứng xung trần (Tùy chọn)",
      offByDefault: "TẮT MẶC ĐỊNH",
      gpuLockTitle: "Khóa cứng GPU 975 MHz",
      gpuLockDesc: "Ép sàn GPU ở mức cao nhất (min_pwrlevel=0). Tốn pin & nóng hơn, nên dùng kèm quạt sò lạnh. Tự trả zin khi tắt module.",
      cpuLockTitle: "Khóa cứng CPU tối đa",
      cpuLockDesc: "Giữ cứng cả 3 cụm 1.80 / 2.40 / 2.63 GHz. Chỉ nên bật khi test benchmark hoặc kẹp quạt sò lạnh mạnh. Tự trả zin khi tắt module.",
      thermalSectionTitle: "Tùy chỉnh tắt bóp nhiệt",
      fpsModeTitle: "Mở khóa FPS gốc (60/90/120Hz)",
      fpsModeDesc: "Tắt thermal_fps_adjuster & giới hạn nhiệt mặt lưng DisplayModeDirector.",
      gpuModeTitle: "Mở khóa trần GPU (975 MHz)",
      gpuModeDesc: "Giữ trần max_clock_mhz = 975 MHz & thermal_pwrlevel = 0 (vẫn tự hạ xung khi tải nhẹ).",
      flaModeTitle: "Tắt giới hạn RSC FLA",
      flaModeDesc: "Đặt fla_enable = 0 & min_cap = 1000 để tránh bóp khung hình ngầm.",
      capModeTitle: "Giữ trần xung CPU",
      capModeDesc: "Liên tục giữ scaling_max_freq ở mức tối đa 1.80 / 2.40 / 2.63 GHz.",
      tempGuardTitle: "Bảo vệ quá nhiệt tự động (temp_guard)",
      tempGuardDesc: "Tự tạm trả điều khiển nhiệt & mở khóa sàn CPU/GPU nếu nhiệt SoC chạm ngưỡng:",
      guardOff: "Tắt",
      noteLine1: "Nên TẮT module khi không chơi game để máy mát & tiết kiệm pin.",
      noteLine2: "Mọi thay đổi có hiệu lực trong vài giây (chu kỳ canh 10s, không dừng vperf/perfservice) — không cần khởi động lại.",
      errKsuOnly: "Chỉ chạy trong KernelSU WebUI",
      errTimeout: "Hết thời gian chờ",
      errInvalidJson: "Dữ liệu JSON không hợp lệ",
      errPrefix: "Lỗi: {msg}",
      toastToggled: "Đã chuyển trạng thái Thermal Killer!",
      toastRefreshed: "Đã làm mới thông số!",
      toastReset: "Đã khôi phục mặc định (tắt khóa trần CPU/GPU)!",
      toastSettingOn: "Đã BẬT {name}",
      toastSettingOff: "Đã TẮT {name}",
      toastGuardOff: "Đã tắt bảo vệ quá nhiệt",
      toastGuardSet: "Đặt bảo vệ quá nhiệt: {temp}°C",
      toastLangChanged: "Đã đổi ngôn ngữ: {lang}",
      setting_gpu_lock_max: "Khóa cứng GPU 975 MHz",
      setting_cpu_lock_max: "Khóa cứng CPU tối đa",
      setting_fps_mode: "Mở khóa FPS gốc",
      setting_gpu_mode: "Mở khóa trần GPU",
      setting_fla_mode: "Tắt giới hạn RSC FLA",
      setting_cap_mode: "Giữ trần xung CPU"
    },

    en: {
      langButton: "Language: English",
      langModalTitle: "Select Language",
      langAutoTitle: "Auto (System)",
      langAutoSub: "Detected: {lang} ({locale})",
      langAutoSubNoLocale: "Detected: {lang}",
      langClose: "Close",
      statusOnTitle: "ACTIVE · Thermal Limit Disabled",
      statusOnSub: "{model} · Daemon PID {pid}",
      statusOffTitle: "STOPPED · 100% Stock Restored",
      statusOffSub: "{model} · Tap the button on the right to enable",
      powerBtnOn: "ON",
      powerBtnOff: "OFF",
      liveTitle: "Live Telemetry",
      liveAuto3s: "Auto-refresh 3s",
      metricBattery: "Battery",
      metricSkin: "Back Skin",
      metricShell: "Game Shell",
      metricCpu0: "CPU Cluster 0",
      metricCpu4: "CPU Cluster 4",
      metricCpu7: "CPU Cluster 7",
      cpuCapLabel: "cap {freq}",
      metricGpu: "GPU Adreno 720",
      gpuSubFmt: "load {busy}% · {mode}",
      gpuModeLocked: "Max locked",
      gpuModeAuto: "Dynamic",
      metricThermalSys: "Thermal System",
      teLabel: "TE: {state}",
      teStopped: "Stopped",
      teRunning: "Running",
      flaTfaFmt: "FLA={fla} · TFA={tfa}",
      stateOn: "ON",
      stateOff: "OFF",
      btnRefresh: "Refresh Now",
      btnReset: "Restore Defaults",
      lockSectionTitle: "Hard-Lock Max Clocks (Optional)",
      offByDefault: "OFF BY DEFAULT",
      gpuLockTitle: "Hard-Lock GPU 975 MHz",
      gpuLockDesc: "Forces GPU floor to peak level (min_pwrlevel=0). Higher battery drain & heat; use with an active cooler. Auto-restores to stock when disabled.",
      cpuLockTitle: "Hard-Lock CPU Max",
      cpuLockDesc: "Pins all 3 clusters at 1.80 / 2.40 / 2.63 GHz. Recommended only for benchmarks or with a strong active cooler. Auto-restores to stock when disabled.",
      thermalSectionTitle: "Thermal Control Settings",
      fpsModeTitle: "Unlock Native FPS (60/90/120Hz)",
      fpsModeDesc: "Disables thermal_fps_adjuster & DisplayModeDirector skin thermal throttling.",
      gpuModeTitle: "Unlock GPU Ceiling (975 MHz)",
      gpuModeDesc: "Keeps max_clock_mhz = 975 MHz & thermal_pwrlevel = 0 (still downclocks under light load).",
      flaModeTitle: "Disable RSC FLA Limit",
      flaModeDesc: "Sets fla_enable = 0 & min_cap = 1000 to prevent hidden frame-rate throttling.",
      capModeTitle: "Hold CPU Frequency Ceiling",
      capModeDesc: "Continuously keeps scaling_max_freq at 1.80 / 2.40 / 2.63 GHz.",
      tempGuardTitle: "Auto Overheat Guard (temp_guard)",
      tempGuardDesc: "Temporarily restores thermal control & unlocks CPU/GPU floor if SoC temperature reaches:",
      guardOff: "Off",
      noteLine1: "Turn OFF the module when not gaming to keep the device cool & save battery.",
      noteLine2: "All changes apply within seconds (10s watchdog interval, keeps vperf/perfservice intact) — no reboot required.",
      errKsuOnly: "KernelSU WebUI only",
      errTimeout: "Request timed out",
      errInvalidJson: "Invalid JSON response",
      errPrefix: "Error: {msg}",
      toastToggled: "Thermal Killer state toggled!",
      toastRefreshed: "Telemetry refreshed!",
      toastReset: "Defaults restored (CPU/GPU hard-locks disabled)!",
      toastSettingOn: "Enabled: {name}",
      toastSettingOff: "Disabled: {name}",
      toastGuardOff: "Overheat guard disabled",
      toastGuardSet: "Overheat guard set to {temp}°C",
      toastLangChanged: "Language set to {lang}",
      setting_gpu_lock_max: "Hard-Lock GPU 975 MHz",
      setting_cpu_lock_max: "Hard-Lock CPU Max",
      setting_fps_mode: "Unlock Native FPS",
      setting_gpu_mode: "Unlock GPU Ceiling",
      setting_fla_mode: "Disable RSC FLA Limit",
      setting_cap_mode: "Hold CPU Frequency Ceiling"
    },

    ru: {
      langButton: "Язык: Русский",
      langModalTitle: "Выбор языка",
      langAutoTitle: "Авто (Системный)",
      langAutoSub: "Определено: {lang} ({locale})",
      langAutoSubNoLocale: "Определено: {lang}",
      langClose: "Закрыть",
      statusOnTitle: "ВКЛЮЧЕНО · Троттлинг снят",
      statusOnSub: "{model} · Демон PID {pid}",
      statusOffTitle: "ВЫКЛЮЧЕНО · 100% сток",
      statusOffSub: "{model} · Нажмите кнопку справа для включения",
      powerBtnOn: "ВКЛ",
      powerBtnOff: "ВЫКЛ",
      liveTitle: "Мониторинг в реальном времени",
      liveAuto3s: "Автообновление 3с",
      metricBattery: "Батарея",
      metricSkin: "Корпус (Skin)",
      metricShell: "Игровой датчик (Shell)",
      metricCpu0: "CPU Кластер 0",
      metricCpu4: "CPU Кластер 4",
      metricCpu7: "CPU Кластер 7",
      cpuCapLabel: "макс. {freq}",
      metricGpu: "GPU Adreno 720",
      gpuSubFmt: "нагрузка {busy}% · {mode}",
      gpuModeLocked: "Макс. фикс.",
      gpuModeAuto: "Авто",
      metricThermalSys: "Термосистема",
      teLabel: "TE: {state}",
      teStopped: "Остановлен",
      teRunning: "Работает",
      flaTfaFmt: "FLA={fla} · TFA={tfa}",
      stateOn: "ВКЛ",
      stateOff: "ВЫКЛ",
      btnRefresh: "Обновить сейчас",
      btnReset: "Сбросить настройки",
      lockSectionTitle: "Жёсткая фиксация частот (Опция)",
      offByDefault: "ВЫКЛ ПО УМОЛЧАНИЮ",
      gpuLockTitle: "Фиксация GPU 975 МГц",
      gpuLockDesc: "Фиксирует минимальную частоту GPU на пике (min_pwrlevel=0). Выше нагрев и расход заряда — нужен кулер. Автосброс в сток при выключении модуля.",
      cpuLockTitle: "Фиксация CPU на максимум",
      cpuLockDesc: "Удерживает все 3 кластера на 1.80 / 2.40 / 2.63 ГГц. Только для бенчмарков или мощного кулера. Автосброс в сток при выключении модуля.",
      thermalSectionTitle: "Настройки снятия термолимитов",
      fpsModeTitle: "Разблокировка FPS (60/90/120 Гц)",
      fpsModeDesc: "Отключает thermal_fps_adjuster и термоограничение DisplayModeDirector.",
      gpuModeTitle: "Снять лимит GPU (975 МГц)",
      gpuModeDesc: "Удерживает max_clock_mhz = 975 МГц и thermal_pwrlevel = 0 (частота снижается без нагрузки).",
      flaModeTitle: "Отключить лимит RSC FLA",
      flaModeDesc: "Устанавливает fla_enable = 0 и min_cap = 1000 для снятия скрытого ограничения кадров.",
      capModeTitle: "Удерживать потолок частот CPU",
      capModeDesc: "Постоянно удерживает scaling_max_freq на максимуме 1.80 / 2.40 / 2.63 ГГц.",
      tempGuardTitle: "Автозащита от перегрева (temp_guard)",
      tempGuardDesc: "Временно возвращает термоконтроль и снимает фиксацию CPU/GPU при достижении температуры SoC:",
      guardOff: "Выкл",
      noteLine1: "Рекомендуется ВЫКЛЮЧАТЬ модуль вне игр для снижения нагрева и экономии заряда.",
      noteLine2: "Изменения применяются за пару секунд (цикл мониторинга 10с, без остановки vperf/perfservice) — перезагрузка не нужна.",
      errKsuOnly: "Работает только в KernelSU WebUI",
      errTimeout: "Время ожидания истекло",
      errInvalidJson: "Некорректный ответ JSON",
      errPrefix: "Ошибка: {msg}",
      toastToggled: "Состояние Thermal Killer изменено!",
      toastRefreshed: "Показатели обновлены!",
      toastReset: "Сброшено по умолчанию (фиксация CPU/GPU отключена)!",
      toastSettingOn: "Включено: {name}",
      toastSettingOff: "Отключено: {name}",
      toastGuardOff: "Защита от перегрева отключена",
      toastGuardSet: "Порог защиты от перегрева: {temp}°C",
      toastLangChanged: "Язык изменён: {lang}",
      setting_gpu_lock_max: "Фиксация GPU 975 МГц",
      setting_cpu_lock_max: "Фиксация CPU на максимум",
      setting_fps_mode: "Разблокировка FPS",
      setting_gpu_mode: "Снять лимит GPU",
      setting_fla_mode: "Отключить лимит RSC FLA",
      setting_cap_mode: "Удерживать потолок CPU"
    },

    zh: {
      langButton: "语言：简体中文",
      langModalTitle: "选择语言",
      langAutoTitle: "自动（跟随系统）",
      langAutoSub: "已检测：{lang} ({locale})",
      langAutoSubNoLocale: "已检测：{lang}",
      langClose: "关闭",
      statusOnTitle: "已开启 · 温控限频已解除",
      statusOnSub: "{model} · 守护进程 PID {pid}",
      statusOffTitle: "已关闭 · 已完全恢复原厂",
      statusOffSub: "{model} · 点击右侧按钮开启",
      powerBtnOn: "已开启",
      powerBtnOff: "已关闭",
      liveTitle: "实时状态监控",
      liveAuto3s: "每3秒自动刷新",
      metricBattery: "电池温度",
      metricSkin: "机身背面 (Skin)",
      metricShell: "游戏外壳 (Shell)",
      metricCpu0: "CPU 簇 0",
      metricCpu4: "CPU 簇 4",
      metricCpu7: "CPU 簇 7",
      cpuCapLabel: "上限 {freq}",
      metricGpu: "GPU Adreno 720",
      gpuSubFmt: "负载 {busy}% · {mode}",
      gpuModeLocked: "已锁定最高频",
      gpuModeAuto: "动态调频",
      metricThermalSys: "温控系统",
      teLabel: "TE: {state}",
      teStopped: "已停止",
      teRunning: "运行中",
      flaTfaFmt: "FLA={fla} · TFA={tfa}",
      stateOn: "开",
      stateOff: "关",
      btnRefresh: "立即刷新",
      btnReset: "恢复默认设置",
      lockSectionTitle: "硬锁定最高频率（可选）",
      offByDefault: "默认关闭",
      gpuLockTitle: "锁定 GPU 975 MHz",
      gpuLockDesc: "强制锁定 GPU 最低档位至最高频 (min_pwrlevel=0)。功耗与发热更高，建议配合散热背夹使用。关闭模块后自动恢复原厂。",
      cpuLockTitle: "锁定 CPU 最高频率",
      cpuLockDesc: "将三簇频率固定在 1.80 / 2.40 / 2.63 GHz。仅建议跑分或强力散热背夹时开启。关闭模块后自动恢复原厂。",
      thermalSectionTitle: "温控解除选项",
      fpsModeTitle: "解锁原生帧率 (60/90/120Hz)",
      fpsModeDesc: "关闭 thermal_fps_adjuster 及 DisplayModeDirector 温控降帧限制。",
      gpuModeTitle: "解锁 GPU 频率上限 (975 MHz)",
      gpuModeDesc: "保持 max_clock_mhz = 975 MHz 且 thermal_pwrlevel = 0（轻负载仍会自动降频）。",
      flaModeTitle: "关闭 RSC FLA 限制",
      flaModeDesc: "设置 fla_enable = 0 与 min_cap = 1000，避免后台隐性限制帧率。",
      capModeTitle: "维持 CPU 频率上限",
      capModeDesc: "持续保持 scaling_max_freq 为最高 1.80 / 2.40 / 2.63 GHz。",
      tempGuardTitle: "自动过热保护 (temp_guard)",
      tempGuardDesc: "当 SoC 温度达到阈值时，自动暂时恢复温控并解除 CPU/GPU 锁频：",
      guardOff: "关闭",
      noteLine1: "非游戏场景建议关闭模块，以降低发热并节省电量。",
      noteLine2: "所有更改数秒内生效（10秒巡检周期，不停止 vperf/perfservice），无需重启设备。",
      errKsuOnly: "仅支持在 KernelSU WebUI 中运行",
      errTimeout: "请求超时",
      errInvalidJson: "JSON 数据格式无效",
      errPrefix: "错误：{msg}",
      toastToggled: "已切换 Thermal Killer 状态！",
      toastRefreshed: "实时数据已刷新！",
      toastReset: "已恢复默认设置（已关闭 CPU/GPU 锁频）！",
      toastSettingOn: "已开启：{name}",
      toastSettingOff: "已关闭：{name}",
      toastGuardOff: "已关闭过热保护",
      toastGuardSet: "已设置过热保护阈值：{temp}°C",
      toastLangChanged: "语言已切换为：{lang}",
      setting_gpu_lock_max: "锁定 GPU 975 MHz",
      setting_cpu_lock_max: "锁定 CPU 最高频率",
      setting_fps_mode: "解锁原生帧率",
      setting_gpu_mode: "解锁 GPU 频率上限",
      setting_fla_mode: "关闭 RSC FLA 限制",
      setting_cap_mode: "维持 CPU 频率上限"
    },

    "zh-TW": {
      langButton: "語言：繁體中文",
      langModalTitle: "選擇語言",
      langAutoTitle: "自動（跟隨系統）",
      langAutoSub: "已偵測：{lang} ({locale})",
      langAutoSubNoLocale: "已偵測：{lang}",
      langClose: "關閉",
      statusOnTitle: "已啟用 · 已解除溫控限頻",
      statusOnSub: "{model} · 背景監控 PID {pid}",
      statusOffTitle: "已停用 · 已完全還原原廠",
      statusOffSub: "{model} · 點擊右側按鈕啟用",
      powerBtnOn: "已啟用",
      powerBtnOff: "已停用",
      liveTitle: "即時硬體監控",
      liveAuto3s: "每 3 秒自動更新",
      metricBattery: "電池溫度",
      metricSkin: "機身背面 (Skin)",
      metricShell: "遊戲機殼 (Shell)",
      metricCpu0: "處理器叢集 0",
      metricCpu4: "處理器叢集 4",
      metricCpu7: "處理器叢集 7",
      cpuCapLabel: "上限 {freq}",
      metricGpu: "GPU Adreno 720",
      gpuSubFmt: "負載 {busy}% · {mode}",
      gpuModeLocked: "已鎖定最高頻",
      gpuModeAuto: "動態調整",
      metricThermalSys: "溫控系統",
      teLabel: "TE: {state}",
      teStopped: "已停止",
      teRunning: "執行中",
      flaTfaFmt: "FLA={fla} · TFA={tfa}",
      stateOn: "開",
      stateOff: "關",
      btnRefresh: "立即重新整理",
      btnReset: "還原預設設定",
      lockSectionTitle: "強制鎖定最高頻率（選用）",
      offByDefault: "預設關閉",
      gpuLockTitle: "鎖定 GPU 975 MHz",
      gpuLockDesc: "強制將 GPU 最低頻率固定於最高檔位 (min_pwrlevel=0)。耗電與發熱較高，建議搭配散熱背夾使用；停用模組時自動還原原廠。",
      cpuLockTitle: "鎖定處理器最高頻率",
      cpuLockDesc: "將三個處理器叢集固定於 1.80 / 2.40 / 2.63 GHz。僅建議效能測試或搭配強力散熱背夾時啟用；停用模組時自動還原原廠。",
      thermalSectionTitle: "溫控解除設定",
      fpsModeTitle: "解鎖原生更新率 (60/90/120Hz)",
      fpsModeDesc: "停用 thermal_fps_adjuster 與 DisplayModeDirector 機身溫控降頻限制。",
      gpuModeTitle: "解鎖 GPU 頻率上限 (975 MHz)",
      gpuModeDesc: "維持 max_clock_mhz = 975 MHz 與 thermal_pwrlevel = 0（輕負載時仍會自動降頻）。",
      flaModeTitle: "停用 RSC FLA 限制",
      flaModeDesc: "設定 fla_enable = 0 與 min_cap = 1000，避免背景隱性限制更新率與影格數。",
      capModeTitle: "維持處理器頻率上限",
      capModeDesc: "持續保持 scaling_max_freq 於最高 1.80 / 2.40 / 2.63 GHz。",
      tempGuardTitle: "過熱自動保護 (temp_guard)",
      tempGuardDesc: "當 SoC 溫度觸及門檻時，自動暫時恢復溫控並解除處理器／GPU 頻率鎖定：",
      guardOff: "關閉",
      noteLine1: "非遊戲期間建議停用模組，以維持機身低溫並節省電量。",
      noteLine2: "所有變更將於數秒內生效（10 秒監控週期，不中斷 vperf/perfservice），無須重新啟動裝置。",
      errKsuOnly: "僅支援於 KernelSU WebUI 中執行",
      errTimeout: "連線逾時",
      errInvalidJson: "JSON 回傳資料格式無效",
      errPrefix: "錯誤：{msg}",
      toastToggled: "已切換 Thermal Killer 狀態！",
      toastRefreshed: "即時監控資料已更新！",
      toastReset: "已還原預設設定（已停用處理器／GPU 鎖頻）！",
      toastSettingOn: "已啟用：{name}",
      toastSettingOff: "已停用：{name}",
      toastGuardOff: "已停用過熱自動保護",
      toastGuardSet: "已設定過熱保護溫度：{temp}°C",
      toastLangChanged: "語言已切換為：{lang}",
      setting_gpu_lock_max: "鎖定 GPU 975 MHz",
      setting_cpu_lock_max: "鎖定處理器最高頻率",
      setting_fps_mode: "解鎖原生更新率",
      setting_gpu_mode: "解鎖 GPU 頻率上限",
      setting_fla_mode: "停用 RSC FLA 限制",
      setting_cap_mode: "維持處理器頻率上限"
    }
  };

  function mapLocaleToLang(locale) {
    if (!locale) return "en";
    var s = String(locale).trim().toLowerCase().replace(/_/g, "-");
    if (!s) return "en";
    if (s === "vi" || s.indexOf("vi-") === 0) return "vi";
    if (
      s === "ru" || s.indexOf("ru-") === 0 ||
      s === "be" || s.indexOf("be-") === 0 ||
      s === "kk" || s.indexOf("kk-") === 0
    ) return "ru";
    if (
      s === "zh-tw" || s.indexOf("zh-tw-") === 0 ||
      s === "zh-hk" || s.indexOf("zh-hk-") === 0 ||
      s === "zh-mo" || s.indexOf("zh-mo-") === 0 ||
      s === "zh-hant" || s.indexOf("zh-hant-") === 0 ||
      (s.indexOf("zh-") === 0 && s.indexOf("-hant") !== -1)
    ) return "zh-TW";
    if (s === "zh" || s.indexOf("zh-") === 0) return "zh";
    return "en";
  }

  function detectSystemLocale(deviceLocale) {
    if (deviceLocale && String(deviceLocale).trim()) {
      return String(deviceLocale).trim();
    }
    if (typeof navigator !== "undefined" && navigator) {
      if (Array.isArray(navigator.languages) && navigator.languages.length > 0 && navigator.languages[0]) {
        return String(navigator.languages[0]).trim();
      }
      if (navigator.language) {
        return String(navigator.language).trim();
      }
    }
    return "en";
  }

  function isValidPref(pref) {
    return VALID_PREFS.indexOf(pref) !== -1;
  }

  function resolveLang(pref, deviceLocale) {
    if (pref && pref !== "auto" && Object.prototype.hasOwnProperty.call(TRANSLATIONS, pref)) {
      return pref;
    }
    return mapLocaleToLang(detectSystemLocale(deviceLocale));
  }

  function formatString(template, params) {
    if (!params) return template;
    return String(template).replace(/\{([a-zA-Z0-9_]+)\}/g, function (match, k) {
      return Object.prototype.hasOwnProperty.call(params, k) && params[k] != null
        ? String(params[k])
        : match;
    });
  }

  function t(lang, key, params) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    var val = Object.prototype.hasOwnProperty.call(dict, key)
      ? dict[key]
      : (Object.prototype.hasOwnProperty.call(TRANSLATIONS.en, key) ? TRANSLATIONS.en[key] : key);
    return formatString(val, params);
  }

  var api = {
    SUPPORTED_LANGS: SUPPORTED_LANGS,
    VALID_PREFS: VALID_PREFS,
    LANG_META: LANG_META,
    TRANSLATIONS: TRANSLATIONS,
    mapLocaleToLang: mapLocaleToLang,
    detectSystemLocale: detectSystemLocale,
    isValidPref: isValidPref,
    resolveLang: resolveLang,
    t: t
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.TK_I18N = api;
  }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
