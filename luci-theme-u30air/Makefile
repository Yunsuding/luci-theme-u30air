#
# Copyright (C) 2026 U30Air Theme Contributors
#
# This is free software, licensed under the Apache License, Version 2.0.
#

include $(TOPDIR)/rules.mk

LUCI_TITLE:=U30Air Dark Glassmorphism Theme
LUCI_DEPENDS:=+luci-base

PKG_VERSION:=1.0.0
PKG_RELEASE:=1
PKG_LICENSE:=Apache-2.0

define Package/luci-theme-u30air/postrm
#!/bin/sh
[ -n "$${IPKG_INSTROOT}" ] || {
	if [ "$$(uci -q get luci.main.mediaurlbase)" = "/luci-static/u30air" ]; then
		uci set luci.main.mediaurlbase='/luci-static/bootstrap'
	fi
	uci -q delete luci.themes.U30Air
	uci commit luci
	rm -rf /tmp/luci-indexcache /tmp/luci-modulecache/
}
exit 0
endef

include ../../luci.mk

# call BuildPackage - OpenWrt buildroot signature
