#!/system/bin/sh
# Action toggle ON/OFF for thermal_killer_z9(CN)_v1.2 (iQOO Z9 CN - V2361A)

MODDIR=${0%/*}
FLAG="$MODDIR/toggle_off"
ORIG="$MODDIR/orig_state"
LOCK="$MODDIR/.daemon.lock"

alive() {
  [ -f "$LOCK" ] || return 1
  p=$(cat "$LOCK" 2>/dev/null); [ -n "$p" ] || return 1
  kill -0 "$p" 2>/dev/null || return 1
  tr "\0" " " < "/proc/$p/cmdline" 2>/dev/null | grep -q vivo_iqoo_thermal_killer
}

desc() {
  sed -i "s|^description=.*|description=$1|" "$MODDIR/module.prop" 2>/dev/null
}

restart_gamewatch() {
  pids=$(pidof com.vivo.gamewatch 2>/dev/null)
  if [ -n "$pids" ]; then
    for gp in $pids; do kill "$gp" 2>/dev/null; done
  else
    am force-stop com.vivo.gamewatch 2>/dev/null
  fi
  if [ -r /data/adb/modules/gamecube_z9_cn/gc_ctl.sh ]; then
    (sleep 4; sh /data/adb/modules/gamecube_z9_cn/gc_ctl.sh sync >/dev/null 2>&1) </dev/null >/dev/null 2>&1 &
  fi
}

if alive && [ ! -f "$FLAG" ]; then
  # ---- ON -> OFF (100% Stock Restore for V2361A) ----
  touch "$FLAG"
  if [ -f "$LOCK" ]; then
    _lp=$(cat "$LOCK" 2>/dev/null)
    [ -n "$_lp" ] && kill "$_lp" 2>/dev/null
  fi
  _bb=""; [ -x /data/adb/ksu/bin/busybox ] && _bb=/data/adb/ksu/bin/busybox
  _pids=""
  if [ -n "$_bb" ]; then
    _pids=$("$_bb" pgrep -f 'vivo_iqoo_thermal_killer/service.sh --daemon-loop' 2>/dev/null)
  elif command -v pgrep >/dev/null 2>&1; then
    _pids=$(pgrep -f 'vivo_iqoo_thermal_killer/service.sh --daemon-loop' 2>/dev/null)
  fi
  for pid in $_pids; do
    [ "$pid" = "$$" ] && continue
    kill "$pid" 2>/dev/null
  done
  rm -f "$LOCK"

  WALT_TP=0
  RSC_FLA=1
  RSC_MIN_CAP=850
  MIN_P0=614400
  MIN_P4=652800
  MIN_P7=652800
  KGSL_STOCK_MIN_PWR=7
  [ -f "$ORIG" ] && . "$ORIG"
  [ -e /proc/sys/walt/sched_enable_tp ] && echo "${WALT_TP:-0}" > /proc/sys/walt/sched_enable_tp 2>/dev/null
  [ -e /sys/rsc/fas/fla_enable ] && echo "${RSC_FLA:-1}" > /sys/rsc/fas/fla_enable 2>/dev/null
  [ -e /sys/rsc/fas/fla_min_cap_guarantee ] && echo "${RSC_MIN_CAP:-850}" > /sys/rsc/fas/fla_min_cap_guarantee 2>/dev/null
  [ -e /sys/class/kgsl/kgsl-3d0/min_pwrlevel ] && echo "${KGSL_STOCK_MIN_PWR:-7}" > /sys/class/kgsl/kgsl-3d0/min_pwrlevel 2>/dev/null
  [ -e /sys/devices/system/cpu/cpufreq/policy0/scaling_min_freq ] && echo "${MIN_P0:-614400}" > /sys/devices/system/cpu/cpufreq/policy0/scaling_min_freq 2>/dev/null
  [ -e /sys/devices/system/cpu/cpufreq/policy4/scaling_min_freq ] && echo "${MIN_P4:-652800}" > /sys/devices/system/cpu/cpufreq/policy4/scaling_min_freq 2>/dev/null
  [ -e /sys/devices/system/cpu/cpufreq/policy7/scaling_min_freq ] && echo "${MIN_P7:-652800}" > /sys/devices/system/cpu/cpufreq/policy7/scaling_min_freq 2>/dev/null
  rm -f "$ORIG"

  cmd thermalservice reset >/dev/null 2>&1
  setprop persist.debug.rms.thermal_fps_adjuster true 2>/dev/null
  restart_gamewatch
  settings delete system min_refresh_rate >/dev/null 2>&1
  settings put system gamewatch_game_target_fps -1 >/dev/null 2>&1
  setprop persist.vendor.vperf_launch_thermal true 2>/dev/null
  setprop persist.vivo.benchmark_thermal.enable 0 2>/dev/null

  start thermal-engine 2>/dev/null; setprop ctl.start thermal-engine 2>/dev/null

  sleep 2
  desc "[⚪ OFF · Đã trả zin 100%] Bấm Thao tác (Action) hoặc WebUI để BẬT tắt nhiệt + giữ FPS gốc."
  echo "thermal_killer_z9(CN)_v1.2: OFF (DA TRA ZIN 100%)"
  echo "- fla_enable / min_cap: $(cat /sys/rsc/fas/fla_enable 2>/dev/null) / $(cat /sys/rsc/fas/fla_min_cap_guarantee 2>/dev/null)"
  echo "- thermal_fps_adjuster: $(getprop persist.debug.rms.thermal_fps_adjuster)"
  echo "- thermal-engine:       $(getprop init.svc.thermal-engine)"
  echo "- gamewatch PID:        $(pidof com.vivo.gamewatch 2>/dev/null)"
  dumpsys thermalservice 2>/dev/null | grep -E "IsStatusOverride|Thermal Status" | sed "s/^/- /"
else
  # ---- OFF -> ON ----
  rm -f "$FLAG"
  sh "$MODDIR/service.sh" </dev/null >/dev/null 2>&1
  sleep 2
  if alive; then
    desc "[✅ ON · Đang chạy] Đã tắt bóp nhiệt CPU/GPU + giữ FPS gốc (60/90/120Hz). Mở WebUI hoặc bấm Action để chỉnh/tắt."
    echo "thermal_killer_z9(CN)_v1.2: ON"
    echo "- daemon PID:           $(cat "$LOCK")"
    echo "- fla_enable / min_cap: $(cat /sys/rsc/fas/fla_enable 2>/dev/null) / $(cat /sys/rsc/fas/fla_min_cap_guarantee 2>/dev/null)"
    echo "- thermal_fps_adjuster: $(getprop persist.debug.rms.thermal_fps_adjuster)"
    echo "- thermal-engine:       $(getprop init.svc.thermal-engine)"
    echo "- gamewatch PID:        $(pidof com.vivo.gamewatch 2>/dev/null)"
    dumpsys thermalservice 2>/dev/null | grep -E "IsStatusOverride|Thermal Status" | sed "s/^/- /"
  else
    touch "$FLAG"
    echo "Khong khoi dong duoc daemon - kiem tra $MODDIR/thermal_killer.log"
  fi
fi
