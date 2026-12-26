// U30Air Static Theme Preview — Stateful In-Memory Mock API
// Intercepts /api/* requests only; static HTML panels and ES modules load natively.
(function () {
  'use strict';

  const origFetch = typeof window !== 'undefined' && typeof window.fetch === 'function'
    ? window.fetch.bind(window)
    : null;

  const state = {
    authed: true,
    user: 'admin',
    activeSlot: 1,
    defaultSlot: 1,
    airplaneMode: false,
    mobileData: true,
    vpnEnabled: true,
    killswitch: true,
    wifiEnabled: true,
    btEnabled: false,
    chargePause: false,
    fullOnce: false,
    autoDrain: true,
    powerOnCharger: true,
    ecoMode: false,
    rpsAccel: true,
    ledMode: 'auto',
    chargeTo: 80,
    resumeAt: 70,
    saverBelow: 20,
    hostname: 'u30air-demo',
    activeProfile: 'mihomo',
    selectedNodes: {
      'Proxy': 'Tokyo-01',
      'Direct-Alt': 'Singapore-02',
    },
    rxBytes: 1842209310,
    txBytes: 421889120,
    simProfiles: [
      {
        iccid: '8900000000000000001',
        iccid_masked: '8900•••0001',
        name: 'Demo Primary 5G',
        nickname: '主力流量卡',
        provider: 'Demo Carrier',
        msisdn: '+1 555-0100',
        state: 'enabled',
        active: true,
        allow_cellular: true,
        class: 'operational',
        aid: 'A000000000000001',
      },
      {
        iccid: '8900000000000000002',
        iccid_masked: '8900•••0002',
        name: 'Backup Travel eSIM',
        nickname: '备用漫游卡',
        provider: 'Global Roam',
        msisdn: '+44 7700 900123',
        state: 'disabled',
        active: false,
        allow_cellular: true,
        class: 'operational',
        aid: 'A000000000000002',
      },
    ],
    clients: [
      { mac: 'A4:83:E7:11:22:33', ip: '192.168.1.102', ipv6: '2409:8a00::102', hostname: 'Studio-MacBook', band: '5GHz', rssi: -48, rx_rate: 866, tx_rate: 780, group: 'Proxy', static: true, connected_s: 14230 },
      { mac: 'C0:EE:FB:44:55:66', ip: '192.168.1.128', ipv6: '2409:8a00::128', hostname: 'LivingRoom-TV', band: '5GHz', rssi: -56, rx_rate: 433, tx_rate: 390, group: 'Direct-Alt', static: false, connected_s: 9120 },
      { mac: '78:4F:43:AA:BB:CC', ip: '192.168.1.145', ipv6: '', hostname: 'Pocket-Phone', band: '2.4GHz', rssi: -52, rx_rate: 286, tx_rate: 229, group: 'DIRECT', static: false, connected_s: 3640 },
    ],
    blocklist: [
      { mac: 'DE:AD:BE:EF:00:01', note: '示例黑名单设备' },
    ],
    smsList: [
      { id: '1', slot: 1, index: 1, from: '10000', sender: '10000', address: '10000', text: '【演示运营商】您本周期已使用 18.4 GB，剩余 81.6 GB 5G 流量。', body: '【演示运营商】您本周期已使用 18.4 GB，剩余 81.6 GB 5G 流量。', time: '2026-12-25 21:18:04', ts: 1766697484, dir: 'in', read: true },
      { id: '2', slot: 1, index: 2, from: 'DemoService', sender: 'DemoService', address: 'DemoService', text: '您的演示验证码是 482916，5 分钟内有效。', body: '您的演示验证码是 482916，5 分钟内有效。', time: '2026-12-25 22:05:31', ts: 1766700331, dir: 'in', read: false },
      { id: '3', slot: 2, index: 3, from: 'GlobalRoam', sender: 'GlobalRoam', address: 'GlobalRoam', text: 'Welcome to U30Air theme preview! Wi-Fi Calling demo ready.', body: 'Welcome to U30Air theme preview! Wi-Fi Calling demo ready.', time: '2026-12-25 23:12:09', ts: 1766704329, dir: 'in', read: false },
    ],
    atHistory: [
      { cmd: 'ATI', response: 'DemoModem\nModel: DG-5G-MODEM\nRevision: DEMO-1.0.0\nOK', time: '23:10:02', slot: 1 },
      { cmd: 'AT+CSQ', response: '+CSQ: 27,99\nOK', time: '23:10:15', slot: 1 },
    ],
    subs: [
      { id: 'demo_sub_a', name: '演示订阅 A', url: 'https://example.invalid/sub/demo-a', enabled: true, updated_at: '2026-12-25 20:00:00', count: 4, used_gb: 24.5, total_gb: 200, expire: '2027-06-30', status: 'ok' },
      { id: 'demo_sub_b', name: '演示订阅 B', url: 'https://example.invalid/sub/demo-b', enabled: true, updated_at: '2026-12-25 20:00:05', count: 3, used_gb: 8.2, total_gb: 100, expire: '2027-03-31', status: 'ok' },
    ],
    vpnNodes: {
      'Proxy': [
        { name: 'Tokyo-01', type: 'VLESS', delay: 42 },
        { name: 'Singapore-02', type: 'Trojan', delay: 58 },
        { name: 'Frankfurt-03', type: 'VLESS', delay: 168 },
        { name: 'US-West-04', type: 'Shadowsocks', delay: 132 },
        { name: 'DIRECT', type: 'DIRECT', delay: 12 },
      ],
      'Direct-Alt': [
        { name: 'Singapore-02', type: 'Trojan', delay: 55 },
        { name: 'Tokyo-01', type: 'VLESS', delay: 45 },
        { name: 'HongKong-05', type: 'Hysteria2', delay: 28 },
        { name: 'DIRECT', type: 'DIRECT', delay: 10 },
      ],
    },
    startTime: Date.now() - 1068420000,
    logs: [
      '2026-12-25 23:55:10 [INFO] U30Air preview shell initialized',
      '2026-12-25 23:56:02 [INFO] Cellular link online (5G SA n78, RSRP -78 dBm)',
      '2026-12-25 23:57:18 [INFO] Proxy core healthy, 2 policy groups active',
      '2026-12-25 23:58:44 [INFO] Battery charge limiter active (80% cap)',
    ],
  };

  function uiMeta() {
    return {
      vpn_subtitle: '双策略组自适应分流（静态演示）',
      lan_title: '局域网设备策略组分流（示例）',
      profile_label: '演示融合策略',
      lan_default_badge: '默认走主代理组',
      group_icons: { 'Proxy': '🚀', 'Direct-Alt': '⚡' },
      group_subtitles: { 'Proxy': '主力代理', 'Direct-Alt': '备用线路' },
    };
  }

  function jsonResp(obj, status = 200) {
    return new Response(JSON.stringify(obj), {
      status,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  function randWave(base, amp, period, phase) {
    const t = Date.now() / 1000;
    return Math.max(2048, Math.round(base + amp * Math.sin(t / period + phase) + (Math.random() - 0.5) * amp * 0.45));
  }

  function buildOverview() {
    const rxRate = randWave(2.8 * 1024 * 1024, 1.4 * 1024 * 1024, 4.5, 0.4);
    const txRate = randWave(620 * 1024, 340 * 1024, 5.2, 1.7);
    const uptimeS = Math.floor((Date.now() - state.startTime) / 1000);
    return {
      ok: 1,
      device: 'U30Air 5G',
      hostname: state.hostname,
      panel_version: '1.0.0-preview',
      system_version: '1.0.0',
      release: '1.0.0',
      kernel: '6.6.73-demo',
      lan_ip: '192.168.1.1',
      mgmt_ip: '192.168.1.1',
      remote_ip: '100.64.0.10',
      trial_boot: false,
      uptime: uptimeS,
      wifi_clients_count: state.clients.length,
      cellular_ip: {
        iface: 'eth1',
        ipv4: '100.64.28.14',
        public_ipv4: '203.0.113.42',
        ipv6: '2001:db8::42',
      },
      cellular_qos: {
        operator_name: 'Demo 5G Carrier',
        operator: '00101',
        rat: '5G SA',
        band: 'n78',
        qci: '9',
        dl_rate_str: '1000 Mbps',
        ul_rate_str: '150 Mbps',
        rsrp: -78,
        rsrq: -9,
        sinr: 21,
      },
      signal: {
        operator: '00101',
        rat: '5G SA',
        band: 'n78',
        rsrp: -78,
        rsrq: -9,
        sinr: 21,
      },
      realtime: { rx_rate: rxRate, tx_rate: txRate },
      traffic: {
        today: { rx: state.rxBytes, tx: state.txBytes },
        cycle: { used: 18.4 * 1024 * 1024 * 1024, days_left: 12 },
        cap: { bytes: 100 * 1024 * 1024 * 1024, warn: 80 },
      },
      battery: { capacity: 76, voltage_uv: 3980000 },
      battery_details: {
        capacity: 76,
        voltage_v: 3.98,
        temp_c: 29.4,
        current_ma: state.chargePause ? -12 : 420,
        plugged: true,
        charging: !state.chargePause,
        status: state.chargePause ? 'Not charging' : 'Charging',
      },
      thermal_details: {
        soc: 38.6,
        board: 34.2,
        cpu_big: 41.1,
        modem: 36.8,
        pa: 33.9,
        battery: 29.4,
        level: 'normal',
        level_text: '凉爽正常',
      },
      memory: { total_kb: 1468006, avail_kb: 892108 },
      storage: { root: { size: 3984588, used: 1126400, avail: 2858188 } },
    };
  }

  function buildVpnGroups() {
    return Object.keys(state.vpnNodes).map((name) => ({
      name,
      type: 'Selector',
      now: state.selectedNodes[name] || state.vpnNodes[name][0].name,
      nodes: state.vpnNodes[name],
    }));
  }

  function handleCall(method, req) {
    req = req || {};
    switch (method) {
      case 'overview':
        return buildOverview();
      case 'system.drop_caches':
        return { ok: 1, msg: '演示模式：PageCache 缓存已释放（模拟）' };

      // Cellular / Dual-SIM
      case 'cellular.health':
        return { ok: 1, overall: 'good', score: 96, state: 'registered', msg: '演示蜂窝链路健康', steps: [{ name: '射频状态', ok: true, detail: '5G SA 已注册' }, { name: '数据会话', ok: true, detail: 'IPv4/IPv6 双栈正常' }] };
      case 'cellular.redial':
        return { ok: 1, msg: '演示模式：已完成快速重拨' };
      case 'data.get':
        return { ok: 1, enabled: state.mobileData, airplane_mode: state.airplaneMode, mode: '5G/4G', apn: 'internet', roaming: false, active_slot: state.activeSlot };
      case 'data.set':
        return { ok: 1, msg: '演示模式：APN 设置已保存' };
      case 'data.power':
        if (typeof req.enabled === 'boolean') state.mobileData = req.enabled;
        else state.mobileData = !state.mobileData;
        return { ok: 1, enabled: state.mobileData, msg: '演示模式：移动数据状态已切换' };
      case 'radio.set':
        state.airplaneMode = Boolean(req.airplane_mode);
        return { ok: 1, airplane_mode: state.airplaneMode, msg: '演示模式：飞行模式已更新' };
      case 'lock.get':
        return { ok: 1, nr: 'n41,n78', lte: 'B1,B3,B41', mode: 'auto' };
      case 'lock.set':
        return { ok: 1, nr: req.nr || 'n41,n78', lte: req.lte || 'B1,B3', msg: '演示模式：频段锁定已应用' };
      case 'voice.set':
        return { ok: 1, msg: '演示模式：语音设置已更新' };
      case 'sim.overview':
        return {
          ok: 1,
          active_slot: state.activeSlot,
          default_slot: state.defaultSlot,
          sim2_standby: { enabled: false, active: false, protected: false },
          slots: [
            { slot: 1, present: true, contact_ok: true, cpin: 'READY', carrier: 'Demo 5G', iccid_masked: '8900•••0001', imsi_masked: '00101•••1001', is_euicc: false, active: state.activeSlot === 1, default: state.defaultSlot === 1, apn: 'internet', roaming: false },
            { slot: 2, present: true, contact_ok: true, cpin: 'READY', carrier: 'Global Roam', iccid_masked: '8900•••0002', imsi_masked: '00102•••2002', is_euicc: true, active: state.activeSlot === 2, default: state.defaultSlot === 2, apn: 'global', roaming: true },
          ],
        };
      case 'sim.select':
      case 'sim.switch':
        state.activeSlot = Number(req.slot || (state.activeSlot === 1 ? 2 : 1));
        return { ok: 1, active_slot: state.activeSlot, msg: `演示模式：已切至 SIM ${state.activeSlot}` };
      case 'sim.switch_status':
        return { ok: 1, busy: false, state: 'idle', active_slot: state.activeSlot };
      case 'sim.probe_slot':
        return { ok: 1, slot: Number(req.slot || 2), contact_ok: true, cpin: 'READY', is_euicc: true, iccid_masked: '8900•••0002', imsi_masked: '00102•••2002', aids: ['A0000005591010'], msg: '演示模式：卡槽触点检测正常' };
      case 'sim.standby_set':
        return { ok: 1, enabled: Boolean(req.enabled), msg: '演示模式：双待配置已更新' };
      case 'sim.card_save':
      case 'sim.enable_live':
      case 'sim.flash_switch':
      case 'sim.flash_cancel':
        return { ok: 1, msg: '演示模式：SIM 操作已完成' };
      case 'traffic.get':
        return {
          ok: 1,
          today: { rx: state.rxBytes, tx: state.txBytes },
          cycle: { used: 18.4 * 1024 * 1024 * 1024, days_left: 12 },
          cap: { bytes: 100 * 1024 * 1024 * 1024, warn: 80 },
          daily: [
            { date: '12-20', rx: 1.8e9, tx: 0.4e9 },
            { date: '12-21', rx: 2.3e9, tx: 0.5e9 },
            { date: '12-22', rx: 1.5e9, tx: 0.3e9 },
            { date: '12-23', rx: 3.1e9, tx: 0.6e9 },
            { date: '12-24', rx: 2.7e9, tx: 0.5e9 },
            { date: '12-25', rx: 1.84e9, tx: 0.42e9 },
          ],
        };
      case 'nfc.status':
        return { ok: 1, available: true, enabled: true, msg: '演示 NFC 模块就绪' };
      case 'nfc.toggle':
      case 'nfc.write':
        return { ok: 1, enabled: true, msg: '演示模式：NFC 操作完成' };

      // eSIM & VoWiFi
      case 'euicc.overview':
        return {
          ok: 1,
          slot: Number(req.slot || 2),
          eid_masked: '890490•••0001234',
          free_nvram: 286720,
          profiles: state.simProfiles,
          notifications: [],
          partial: false,
        };
      case 'euicc.nickname': {
        const p = state.simProfiles.find((x) => x.iccid === req.iccid || x.iccid_masked === req.iccid_masked);
        if (p && req.nickname !== undefined) p.nickname = String(req.nickname);
        return { ok: 1, msg: '演示模式：备注已保存' };
      }
      case 'euicc.set_phone':
      case 'euicc.set_smdp':
      case 'euicc.download':
      case 'euicc.download_ack':
      case 'euicc.notif_process':
      case 'euicc.notif_remove':
      case 'euicc.sim_reset':
      case 'euicc.delete':
        return { ok: 1, msg: '演示模式：eUICC 操作已模拟执行' };
      case 'euicc.download_status':
      case 'euicc.op_status':
        return { ok: 1, busy: false, state: 'idle', done: true, msg: '演示状态：空闲' };
      case 'vowifi.status':
        return {
          ok: 1,
          status: {
            state: 'registered',
            running: true,
            registered: true,
            msisdn: '+44 7700 900123',
            carrier: 'Demo Carrier B',
            epdg: 'epdg.example.invalid',
            slot: 2,
          },
          config: { enabled: true, slot: 2, preset: 'carrier_b', route_mode: 'auto' },
        };
      case 'vowifi.inbox':
        return {
          ok: 1,
          threads: [
            { id: 't1', peer: 'DemoBank', last_text: 'Your code is 731920 (Demo)', time: '2026-12-25 22:15', unread: 1, msisdn: '+44 7700 900123' },
            { id: 't2', peer: '+447700900456', last_text: 'Theme preview looks crisp!', time: '2026-12-25 19:40', unread: 0, msisdn: '+44 7700 900123' },
          ],
          messages: [
            { id: 'm1', thread_id: 't1', peer: 'DemoBank', dir: 'in', text: 'Your code is 731920 (Demo)', time: '2026-12-25 22:15:10', read: false },
          ],
          unread: 1,
        };
      case 'vowifi.keepalive_list':
        return { ok: 1, items: [] };
      case 'vowifi.probe_status':
        return { ok: 1, busy: false, state: 'idle', result: '演示模式：通道探测通过' };
      case 'vowifi.config_set':
      case 'vowifi.policy_save':
      case 'vowifi.policy_delete':
      case 'vowifi.probe':
      case 'vowifi.sim_check':
      case 'vowifi.keepalive_set':
      case 'vowifi.keepalive_touch':
      case 'vowifi.mark_read':
      case 'vowifi.export_messages':
      case 'vowifi.messages_clear':
      case 'vowifi.call':
      case 'vowifi.audio':
      case 'vowifi.ussd':
      case 'vowifi.entitlement':
      case 'vowifi.multi_ack':
      case 'vowifi.voice_arm':
      case 'vowifi.voice_disarm':
      case 'vowifi.voice_retranscribe':
      case 'vowifi.gemini_test':
        return { ok: 1, msg: '演示模式：VoWiFi 操作已模拟完成' };

      // SMS, Push, USSD, Call, AT
      case 'sms.list': {
        const slot = req.slot ? Number(req.slot) : 0;
        const msgs = slot ? state.smsList.filter((m) => m.slot === slot) : state.smsList;
        return { ok: 1, slot: slot || 1, messages: msgs };
      }
      case 'sms.send': {
        const msg = {
          id: String(Date.now()),
          slot: Number(req.slot || 1),
          from: '我',
          sender: req.to || req.number || '10000',
          address: req.to || req.number || '10000',
          text: req.text || req.body || '(演示短信)',
          body: req.text || req.body || '(演示短信)',
          time: new Date().toLocaleTimeString(),
          ts: Math.floor(Date.now() / 1000),
          dir: 'out',
          read: true,
        };
        state.smsList.unshift(msg);
        return { ok: 1, msg: '演示模式：短信已模拟发送' };
      }
      case 'sms.delete':
        state.smsList = req.all ? [] : state.smsList.filter((m) => String(m.id) !== String(req.id || req.index));
        return { ok: 1, msg: '演示模式：短信已删除' };
      case 'comm.push_get':
        return { ok: 1, config: { enabled: false, bark_url: '', webhook_url: '', telegram_token: '', telegram_chat_id: '' }, retry_queue: [], card_candidates: [], watcher: { running: true } };
      case 'comm.push_set':
      case 'comm.push_test':
      case 'comm.push_retry_now':
      case 'comm.tg_test':
      case 'comm.card_route_set':
      case 'comm.card_route_delete':
        return { ok: 1, msg: '演示模式：推送配置已模拟保存' };
      case 'ussd.send':
        return { ok: 1, response: '演示 USSD 回复：当前套餐剩余 81.6 GB，有效期至 2027-01-01。' };
      case 'ussd.cancel':
        return { ok: 1, msg: '演示模式：USSD 会话已取消' };
      case 'call.status':
        return { ok: 1, active: false, state: 'idle', calls: [], recent_calls: [] };
      case 'call.dial':
      case 'call.dtmf':
      case 'call.hangup':
        return { ok: 1, msg: '演示模式：呼叫控制已模拟执行' };
      case 'at.history':
        return { ok: 1, history: state.atHistory };
      case 'at.send': {
        const cmd = String(req.cmd || req.command || '').trim().toUpperCase();
        let resp = 'OK';
        if (cmd === 'ATI') resp = 'DemoModem\nModel: DG-5G-MODEM\nRevision: DEMO-1.0.0\nOK';
        else if (cmd === 'AT+CSQ') resp = '+CSQ: 27,99\nOK';
        else if (cmd === 'AT+CPIN?') resp = '+CPIN: READY\nOK';
        else if (cmd === 'AT+COPS?') resp = '+COPS: 0,0,"Demo 5G",11\nOK';
        else resp = `DEMO_REPLY(${cmd || 'AT'})\nOK`;
        state.atHistory.unshift({ cmd: cmd || 'AT', response: resp, time: new Date().toLocaleTimeString(), slot: Number(req.slot || 1) });
        return { ok: 1, response: resp, data: resp };
      }

      // Wi-Fi & LAN
      case 'wifi.get':
        return { ok: 1, enabled: state.wifiEnabled, ssid: 'U30Air-5G', password: '********', band: '5GHz', channel: 36, channel_live: 36, country: 'CN', hidden: false, lan_subnet: '192.168.1.' };
      case 'wifi.set':
        return { ok: 1, msg: '演示模式：Wi-Fi 设置已应用' };
      case 'wifi.power':
        state.wifiEnabled = typeof req.enabled === 'boolean' ? req.enabled : !state.wifiEnabled;
        return { ok: 1, enabled: state.wifiEnabled, msg: `演示模式：Wi-Fi 已${state.wifiEnabled ? '开启' : '关闭'}` };
      case 'wificlient.scan':
        return {
          ok: 1,
          networks: [
            { ssid: 'Home-Fiber-5G', bssid: '00:11:22:33:44:55', signal: -49, channel: 149, security: 'WPA2' },
            { ssid: 'Cafe-Guest', bssid: '66:77:88:99:AA:BB', signal: -67, channel: 6, security: 'OPEN' },
          ],
        };
      case 'wificlient.join':
        return { ok: 1, msg: '演示模式：上游 Wi-Fi 连接请求已模拟' };

      // VPN
      case 'vpn.status':
        return { ok: 1, running: state.vpnEnabled, enabled: state.vpnEnabled, state: state.vpnEnabled ? 'running' : 'stopped', profile: state.activeProfile, killswitch: state.killswitch, ui_meta: uiMeta() };
      case 'vpn.nodes':
        return { ok: 1, profile: state.activeProfile, groups: buildVpnGroups(), ui_meta: uiMeta() };
      case 'vpn.node_delay': {
        const d = 25 + Math.floor(Math.random() * 140);
        return { ok: 1, name: req.name, delay: d };
      }
      case 'vpn.node_select':
        if (req.group && req.name) state.selectedNodes[req.group] = req.name;
        return { ok: 1, applied: true, group: req.group, name: req.name, msg: `演示模式：${req.group} 已切换至 ${req.name}` };
      case 'vpn.profiles':
        return {
          ok: 1,
          active: state.activeProfile,
          profiles: [
            { id: 'mihomo', name: '演示融合策略', active: state.activeProfile === 'mihomo' },
            { id: 'demo_sub_a', name: '演示订阅 A', active: state.activeProfile === 'demo_sub_a' },
          ],
          ui_meta: uiMeta(),
        };
      case 'vpn.use':
        state.activeProfile = req.id || 'mihomo';
        return { ok: 1, active: state.activeProfile, msg: '演示模式：配置文件已切换' };
      case 'vpn.subs':
        return { ok: 1, subscriptions: state.subs };
      case 'vpn.sub_auto_status':
        return { ok: 1, enabled: true, interval_h: 12, last_run: '2026-12-25 20:00:00' };
      case 'vpn.sub_add':
      case 'vpn.sub_refresh':
      case 'vpn.sub_remove':
      case 'vpn.add':
      case 'vpn.remove':
        return { ok: 1, msg: '演示模式：订阅/配置已模拟更新' };
      case 'vpn.service':
        state.vpnEnabled = req.action === 'start' ? true : (req.action === 'stop' ? false : !state.vpnEnabled);
        return { ok: 1, running: state.vpnEnabled, msg: `演示模式：代理服务已${state.vpnEnabled ? '启动' : '停止'}` };
      case 'vpn.killswitch':
        state.killswitch = typeof req.enabled === 'boolean' ? req.enabled : !state.killswitch;
        return { ok: 1, killswitch: state.killswitch, msg: '演示模式：断网保护已切换' };
      case 'vpn.group_exit_ips':
        return { ok: 1, groups: { 'Proxy': { ip: '198.51.100.21', country: 'JP' }, 'Direct-Alt': { ip: '198.51.100.88', country: 'SG' } } };
      case 'vpn.logs':
        return { ok: 1, log: state.logs.join('\n') };
      case 'vpn.engines':
        return { ok: 1, engines: [{ id: 'mihomo', name: 'Mihomo (Demo)', installed: true, version: '1.19.x-demo', active: true }] };
      case 'vpn.mihomo_check':
        return { ok: 1, has_kernel_update: false, has_geo_update: false, local: '1.19.x-demo', upstream: '1.19.x-demo' };
      case 'vpn.mihomo_update':
      case 'vpn.mihomo_update_status':
      case 'vpn.engine_install':
        return { ok: 1, state: 'idle', update_state: 'up_to_date', msg: '演示模式：无需更新' };

      // Power, System, Logs, Backup
      case 'power.get':
        return {
          ok: 1,
          charge_to: state.chargeTo,
          resume_at: state.resumeAt,
          saver_below: state.saverBelow,
          charge_pause: state.chargePause,
          full_once: state.fullOnce,
          auto_drain_enabled: state.autoDrain,
          hiz_active: false,
          hiz_stop_pending: false,
          power_on_charger: state.powerOnCharger,
          plugged_wifi_idle: 0,
          battery_wifi_idle: 0,
        };
      case 'power.control':
        if (req.charge_to !== undefined) state.chargeTo = Number(req.charge_to);
        if (req.resume_at !== undefined) state.resumeAt = Number(req.resume_at);
        if (req.charge_pause !== undefined) state.chargePause = Boolean(req.charge_pause);
        if (req.full_once !== undefined) state.fullOnce = Boolean(req.full_once);
        if (req.auto_drain_enabled !== undefined) state.autoDrain = Boolean(req.auto_drain_enabled);
        if (req.power_on_charger !== undefined) state.powerOnCharger = Boolean(req.power_on_charger);
        return { ok: 1, msg: '演示模式：电源策略已保存' };
      case 'cpu.get':
        return { ok: 1, profile: state.ecoMode ? 'eco' : 'balanced', eco_mode: state.ecoMode, rps_accel: state.rpsAccel, governor: 'schedutil', freq_mhz: 1600 };
      case 'cpu.profile':
        state.ecoMode = req.profile === 'eco';
        return { ok: 1, profile: req.profile || 'balanced', msg: '演示模式：CPU 模式已切换' };
      case 'perf.set':
        if (req.rps !== undefined) state.rpsAccel = Boolean(req.rps);
        if (req.eco !== undefined) state.ecoMode = Boolean(req.eco);
        return { ok: 1, msg: '演示模式：性能选项已应用' };
      case 'led.get':
        return { ok: 1, mode: state.ledMode, led: state.ledMode };
      case 'led.set':
        state.ledMode = req.mode || 'auto';
        return { ok: 1, mode: state.ledMode, msg: '演示模式：指示灯模式已更新' };
      case 'zram.get':
        return { ok: 1, enabled: true, size_mb: 512, used_mb: 34 };
      case 'zram.set':
        return { ok: 1, msg: '演示模式：ZRAM 设置已模拟更新' };
      case 'logs':
        return { ok: 1, logs: state.logs.join('\n') };
      case 'modem.restart':
        return { ok: 1, msg: '演示模式：基带重启已模拟' };
      case 'system.reboot':
        return { ok: 1, msg: '演示模式：不会真实重启设备' };
      case 'job.status':
        return { ok: 1, job: { id: req.id || 'demo', status: 'done', state: 'done', done: true, msg: '完成' } };
      case 'backup.import':
        return { ok: 1, msg: '演示模式：备份导入校验通过（未修改真实配置）' };
      default:
        return { ok: 1, msg: `演示模式：${method} 已模拟完成` };
    }
  }

  async function mockFetch(input, init) {
    const rawUrl = typeof input === 'string' ? input : (input && input.url ? input.url : '');
    let pathname = rawUrl;
    try {
      const u = new URL(rawUrl, (typeof location !== 'undefined' && location.href) || 'http://127.0.0.1/');
      pathname = u.pathname;
    } catch (_) {}

    if (!pathname.startsWith('/api/')) {
      if (origFetch) return origFetch(input, init);
      return jsonResp({ ok: 0, error: 'native fetch unavailable' }, 500);
    }

    let body = {};
    if (init && init.body && typeof init.body === 'string') {
      try { body = JSON.parse(init.body); } catch (_) {}
    }

    if (pathname === '/api/auth/status') {
      return jsonResp({ authenticated: state.authed, username: state.user, password_set: true });
    }
    if (pathname === '/api/login') {
      if (body.password !== undefined && String(body.password).length === 0) {
        return jsonResp({ ok: 0, error: '演示模式：请输入任意非空密码登录' }, 401);
      }
      state.authed = true;
      state.user = body.username || 'admin';
      return jsonResp({ ok: 1, authenticated: true, username: state.user });
    }
    if (pathname === '/api/logout') {
      state.authed = false;
      return jsonResp({ ok: 1 });
    }
    if (pathname === '/api/auth/password') {
      return jsonResp({ ok: 1, msg: '演示模式：密码已模拟更新' });
    }
    if (pathname === '/api/realtime_net') {
      const rxRate = randWave(2.8 * 1024 * 1024, 1.4 * 1024 * 1024, 4.5, 0.4);
      const txRate = randWave(620 * 1024, 340 * 1024, 5.2, 1.7);
      state.rxBytes += Math.round(rxRate * 0.25);
      state.txBytes += Math.round(txRate * 0.25);
      return jsonResp({ ok: 1, rx_rate: rxRate, tx_rate: txRate });
    }
    if (pathname === '/api/cellular_qos') {
      return jsonResp({ ok: 1, operator_name: 'Demo 5G Carrier', rat: '5G SA', band: 'n78', qci: '9', rsrp: -78, rsrq: -9, sinr: 21, dl_rate_str: '1000 Mbps', ul_rate_str: '150 Mbps' });
    }
    if (pathname === '/api/wifi/clients') {
      return jsonResp({
        ok: 1,
        clients: state.clients,
        blocklist: state.blocklist,
        lan_subnet: '192.168.1.',
        policies: { default_group: 'Proxy', clients: state.clients.filter((c) => c.group && c.group !== 'Proxy') },
        ui_meta: uiMeta(),
      });
    }
    if (pathname === '/api/lan/bind') {
      const target = state.clients.find((c) => c.mac === body.mac);
      if (target) {
        target.group = body.group || target.group;
        if (body.ip) target.ip = body.ip;
        target.static = true;
      }
      return jsonResp({ ok: 1, msg: '演示模式：设备策略已绑定' });
    }
    if (pathname === '/api/lan/unbind') {
      const target = state.clients.find((c) => c.mac === body.mac);
      if (target) { target.static = false; target.group = 'Proxy'; }
      return jsonResp({ ok: 1, msg: '演示模式：已解除绑定' });
    }
    if (pathname === '/api/wifi/kick') {
      return jsonResp({ ok: 1, msg: '演示模式：已模拟踢下线' });
    }
    if (pathname === '/api/wifi/block') {
      if (body.mac) state.blocklist.push({ mac: body.mac, note: '手动拉黑（演示）' });
      return jsonResp({ ok: 1, msg: '演示模式：已加入黑名单' });
    }
    if (pathname === '/api/wifi/unblock') {
      state.blocklist = state.blocklist.filter((b) => b.mac !== body.mac);
      return jsonResp({ ok: 1, msg: '演示模式：已移出黑名单' });
    }
    if (pathname === '/api/battery') {
      return jsonResp({ ok: 1, capacity: 76, voltage_v: 3.98, temp_c: 29.4, current_ma: state.chargePause ? -12 : 420, plugged: true, charging: !state.chargePause, status: state.chargePause ? 'Not charging' : 'Charging' });
    }
    if (pathname === '/api/bluetooth/status') {
      return jsonResp({ ok: 1, running: state.btEnabled, enabled: state.btEnabled, detail: state.btEnabled ? '蓝牙演示服务运行中' : '已关闭' });
    }
    if (pathname === '/api/bluetooth/toggle') {
      state.btEnabled = !state.btEnabled;
      return jsonResp({ ok: 1, running: state.btEnabled, enabled: state.btEnabled, msg: `演示模式：蓝牙已${state.btEnabled ? '开启' : '关闭'}` });
    }
    if (pathname === '/api/logs/status') {
      return jsonResp({ ok: 1, disk: { used_mb: 14.2, max_mb: 64 }, policy: { max_mb: 64, retention_days: 7 } });
    }
    if (pathname === '/api/logs/clean') {
      return jsonResp({ ok: 1, freed_bytes: 6422528, freed_str: '6.12 MB', msg: '演示模式：日志已清理' });
    }
    if (pathname === '/api/logs/policy') {
      return jsonResp({ ok: 1, policy: body, msg: '演示模式：日志策略已保存' });
    }
    if (pathname === '/api/backup/download') {
      const sample = {
        format: 'u30air-theme-backup',
        version: 2,
        exported_at: new Date().toISOString(),
        sections: { wifi: { ssid: 'U30Air-5G' }, vpn: { active: state.activeProfile } },
      };
      return new Response(JSON.stringify(sample, null, 2), {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Disposition': 'attachment; filename="u30air-theme-backup.json"',
        },
      });
    }
    if (pathname === '/api/vowifi/recording') {
      return new Response(new Uint8Array(0), { status: 404 });
    }
    if (pathname === '/api/call') {
      const res = handleCall(body.method || '', body.req || {});
      return jsonResp(res);
    }

    return jsonResp({ ok: 1, msg: `演示模式：${pathname} 已响应` });
  }

  if (typeof window !== 'undefined') {
    window.fetch = mockFetch;
    window.__U30AIR_PREVIEW__ = true;
  }
})();
