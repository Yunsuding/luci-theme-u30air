#!/bin/sh
# U30Air Theme Installer / Uninstaller for OpenWrt & ImmortalWrt (23.05 / 24.10 / 25.x)
# Supports both opkg and apk environments; zero system modifications outside LuCI theme paths.

set -eu

SCRIPT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
ACTIVATE=0
UNINSTALL=0

for arg in "$@"; do
	case "$arg" in
		--activate) ACTIVATE=1 ;;
		--uninstall) UNINSTALL=1 ;;
		-h|--help)
			echo "Usage: sh install.sh [--activate | --uninstall]"
			exit 0
			;;
		*)
			echo "Unknown option: $arg" >&2
			exit 1
			;;
	esac
done

clear_luci_cache() {
	rm -rf /tmp/luci-indexcache /tmp/luci-modulecache/ 2>/dev/null || true
}

if [ "$UNINSTALL" -eq 1 ]; then
	if command -v uci >/dev/null 2>&1; then
		if [ "$(uci -q get luci.main.mediaurlbase || true)" = "/luci-static/u30air" ]; then
			uci set luci.main.mediaurlbase='/luci-static/bootstrap'
		fi
		uci -q delete luci.themes.U30Air || true
		uci commit luci || true
	fi
	rm -rf /usr/share/ucode/luci/template/themes/u30air
	rm -rf /www/luci-static/u30air
	rm -f /www/luci-static/resources/menu-u30air.js
	rm -f /etc/uci-defaults/30_luci-theme-u30air
	clear_luci_cache
	echo "U30Air theme removed and LuCI cache cleared."
	exit 0
fi

if [ ! -d /usr/share/ucode/luci/template/themes ]; then
	echo "Error: /usr/share/ucode/luci/template/themes not found." >&2
	echo "This package requires OpenWrt / ImmortalWrt 23.05+ (ucode LuCI)." >&2
	exit 1
fi

mkdir -p /usr/share/ucode/luci/template/themes/u30air
mkdir -p /www/luci-static/u30air
mkdir -p /www/luci-static/resources
mkdir -p /etc/uci-defaults

cp -f "$SCRIPT_DIR/ucode/template/themes/u30air/"*.ut /usr/share/ucode/luci/template/themes/u30air/
cp -f "$SCRIPT_DIR/htdocs/luci-static/u30air/"* /www/luci-static/u30air/
cp -f "$SCRIPT_DIR/htdocs/luci-static/resources/menu-u30air.js" /www/luci-static/resources/menu-u30air.js
cp -f "$SCRIPT_DIR/root/etc/uci-defaults/30_luci-theme-u30air" /etc/uci-defaults/30_luci-theme-u30air

chmod 0644 /usr/share/ucode/luci/template/themes/u30air/*.ut
chmod 0644 /www/luci-static/u30air/*
chmod 0644 /www/luci-static/resources/menu-u30air.js
chmod 0755 /etc/uci-defaults/30_luci-theme-u30air

if command -v uci >/dev/null 2>&1; then
	sh /etc/uci-defaults/30_luci-theme-u30air
	rm -f /etc/uci-defaults/30_luci-theme-u30air
	if [ "$ACTIVATE" -eq 1 ]; then
		uci set luci.main.mediaurlbase='/luci-static/u30air'
		uci commit luci
	fi
fi

clear_luci_cache

echo "U30Air theme installed successfully."
if [ "$ACTIVATE" -eq 1 ]; then
	echo "U30Air has been set as the active LuCI theme."
else
	echo "Select it in LuCI: System -> System -> Language and Style -> Design -> U30Air"
fi
