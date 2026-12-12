/* ==========================================================================
   智臻源 UI_Figma_Delivery · 全站交互引擎 interaction-engine.js  v2.0
   作者：@interaction-router      适用：229 页 pages/frame_XXX.html + 总览 index.html
   能力总览：
     1. 跨页跳转：<a href> / [data-href] / 无显式跳转属性的语义按钮（SEMANTIC_ROUTES 兜底路由 + 微交互反馈）
     2. 真实历史返回栈：[data-back] + sessionStorage 逐级回退；栈空回 data-back 兜底值或 ../index.html
     3. 弹窗 / 抽屉：[data-open] / [data-close] / 遮罩点击 / Esc 关闭
     4. 页内状态：[data-tabs]/[data-tab] + [data-panel-for]/[data-panel]、[data-toggle]、[data-radio]、
        [data-stepper]/[data-step]、[data-toggle-password]、[data-clear-input]、[data-copy]（海军蓝 Toast「已复制」）
     5. Play 悬浮导航栏（仅顶级窗口注入，index.html 缩略 iframe 内自动隐藏）：
        ⊞ 229页总览 · 页码/标题/母版 · ← 上一页 / 下一页 →（键盘 ←/→）· 👁 原图对照侧栏 · ✦ 热区高亮
   数据区（PAGE_META / SEMANTIC_ROUTES）由 tools/build_index.py 依据 manifest.json 自动生成，请勿手改。
   样式铁律：引擎注入的全部样式 100% 使用 theme.css 的 var(--*) 变量，零硬编码颜色。
   ========================================================================== */
(function () {
  "use strict";
  if (window.__ZZY_ENGINE__) { return; }
  window.__ZZY_ENGINE__ = true;

  /*@@DATA_BEGIN@@*/
  var TOTAL_PAGES = 229;
  /* PAGE_META：页码 -> { t: 标题, m: 所属 master_XX, o: _readonly_originals 原图文件名数组 } */
  var PAGE_META = {"001":{"t":"启动页 / 开屏品牌引导页","m":"master_01","o":["frame_001_node-3006-9289_p1.png"]},"002":{"t":"手机号登录页（初始未填写/禁用态）","m":"master_01","o":["frame_002_node-3006-8309_p1.png"]},"003":{"t":"邮箱账号登录页（已填写/激活可提交态）","m":"master_01","o":["frame_003_node-3006-8326_p1.png"]},"004":{"t":"手机号注册页（创建账户初始禁用态）","m":"master_01","o":["frame_004_node-3006-8345_p1.png","frame_004_node-3006-8345_p2.png"]},"005":{"t":"邮箱账号注册页（创建账户初始禁用态）","m":"master_01","o":["frame_005_node-3143-26534_p1.png"]},"006":{"t":"忘记登录密码方式选择弹窗","m":"master_01","o":["frame_006_node-3143-29555_p1.png"]},"007":{"t":"通过密钥重置密码页","m":"master_01","o":["frame_007_node-3006-8386_p1.png"]},"008":{"t":"通过邮箱重置密码页（含自定义键盘浮层）","m":"master_01","o":["frame_008_node-3006-8411_p1.png","frame_008_node-3006-8411_p2.png","frame_008_node-3006-8411_p3.png"]},"009":{"t":"邮箱验证码输入页","m":"master_01","o":["frame_009_node-3006-8400_p1.png"]},"010":{"t":"密码重置成功页（展示临时登录密码）","m":"master_01","o":["frame_010_node-3006-8429_p1.png"]},"011":{"t":"设置新密码页（邮箱验证表单态）","m":"master_01","o":["frame_011_node-3006-8457_p1.png"]},"012":{"t":"验证密钥页（未输入/待粘贴态）","m":"master_01","o":["frame_012_node-9562-18219_p1.png"]},"013":{"t":"验证密钥页（已填入12位密钥态）","m":"master_01","o":["frame_013_node-9562-18227_p1.png"]},"014":{"t":"验证密钥页（校验通过/密钥正确态）","m":"master_01","o":["frame_014_node-9562-18235_p1.png"]},"015":{"t":"滑块拼图人机验证弹窗","m":"master_01","o":["frame_015_node-3006-8553_p1.png","frame_015_node-3006-8553_p2.png"]},"016":{"t":"选择语言页（多语言切换长列表）","m":"master_01","o":["frame_016_node-3006-8579_p1.png","frame_016_node-3006-8579_p2.png"]},"017":{"t":"搜索页（默认搜索历史态）","m":"master_02","o":["frame_017_node-13043-23719_p1.png"]},"018":{"t":"搜索结果页（暂无数据空状态）","m":"master_02","o":["frame_018_node-13043-23636_p1.png"]},"019":{"t":"搜索结果页（理财/投资项目卡片结果态）","m":"master_02","o":["frame_019_node-13043-23655_p1.png"]},"020":{"t":"商城首页（积分、会员与精选商品流）","m":"master_02","o":["frame_020_node-5296-18007_p1.png","frame_020_node-5296-18007_p2.png"]},"021":{"t":"商城首页（完整首屏及向下滚动状态）","m":"master_02","o":["frame_021_node-19426-19679_p1.png","frame_021_node-19426-19679_p2.png"]},"022":{"t":"商城首页（已滚动固定态 / 局部画板副本）","m":"master_02","o":["frame_022_node-19516-21149_p1.png"]},"023":{"t":"独立组件碎片：可兑换现金积分文案","m":"master_02","o":["frame_023_node-19228-20421_p1.png"]},"024":{"t":"独立组件碎片：“去兑换”按钮","m":"master_02","o":["frame_024_node-19228-20424_p1.png"]},"025":{"t":"商城会员卡（银卡 - 暂未开通状态）","m":"master_02","o":["frame_025_node-19175-19839_p1.png"]},"026":{"t":"商城会员卡（已开通状态 - Tab 与卡面等级错配）","m":"master_02","o":["frame_026_node-19176-20247_p1.png"]},"027":{"t":"积分商城订单列表（含旧版 4-Tab 底部栏）","m":"master_02","o":["frame_027_node-19017-33755_p1.png","frame_027_node-19017-33755_p2.png"]},"028":{"t":"“智臻源”品牌与活动中心页（5-Tab 第 2 标签页）","m":"master_02","o":["frame_028_node-19510-19437_p1.png","frame_028_node-19510-19437_p2.png","frame_028_node-19510-19437_p3.png"]},"029":{"t":"独立组件碎片：“合作企业”九宫格占位模板","m":"master_03","o":["frame_029_node-19517-21359_p1.png"]},"030":{"t":"独立素材节点：合作企业 Logo（Intel ARC）","m":"master_03","o":["frame_030_node-19517-21443_p1.png"]},"031":{"t":"独立素材节点：合作企业 Logo（PowerVR by Imagination）","m":"master_03","o":["frame_031_node-19517-21445_p1.png"]},"032":{"t":"独立素材节点：全黑/不可见合作企业 Logo（疑似纯黑矢量）","m":"master_03","o":["frame_032_node-19517-21447_p1.png"]},"033":{"t":"独立素材节点：合作企业 Logo（AMD RADEON）","m":"master_03","o":["frame_033_node-19517-21449_p1.png"]},"034":{"t":"独立素材节点：合作企业 Logo（NVIDIA）","m":"master_03","o":["frame_034_node-19517-21451_p1.png"]},"035":{"t":"独立素材节点：合作企业 Logo（SAMSUNG EXYNOS 蓝字版）","m":"master_03","o":["frame_035_node-19517-21453_p1.png"]},"036":{"t":"独立素材节点：合作企业 Logo（SAMSUNG Exynos 图标版）","m":"master_03","o":["frame_036_node-19517-21455_p1.png"]},"037":{"t":"“智臻源”品牌综合首页（完整长滚动版）","m":"master_02","o":["frame_037_node-9025-19262_p1.png","frame_037_node-9025-19262_p2.png","frame_037_node-9025-19262_p3.png"]},"038":{"t":"独立素材节点：合作企业 Logo（MediaTek）","m":"master_03","o":["frame_038_node-19517-21457_p1.png","frame_038_node-19517-21457_p2.png"]},"039":{"t":"独立素材节点：合作企业 Logo（Apple）","m":"master_03","o":["frame_039_node-19517-21459_p1.png"]},"040":{"t":"设计组件库与素材草稿画板（智臻源模块拆件集合）","m":"master_03","o":["frame_040_node-9160-31303_full_wide.png","frame_040_node-9160-31303_p1.png","frame_040_node-9160-31303_p2.png","frame_040_node-9160-31303_p3.png"]},"041":{"t":"渐变卡片容器背景组件（孤立视觉素材帧）","m":"master_03","o":["frame_041_node-17029-19610_p1.png"]},"042":{"t":"安全保障中心（资金保障金额与条款说明页）","m":"master_03","o":["frame_042_node-13350-17050_p1.png"]},"043":{"t":"新闻资讯（资讯列表页）","m":"master_03","o":["frame_043_node-13020-31433_p1.png"]},"044":{"t":"富文本文章详情页（局部中下段截断帧）","m":"master_03","o":["frame_044_node-3149-30519_p1.png"]},"045":{"t":"知识学堂（分类问答列表页）","m":"master_03","o":["frame_045_node-3006-13302_p1.png"]},"046":{"t":"知识学堂 - 问题/文章详情页","m":"master_03","o":["frame_046_node-3178-33343_p1.png"]},"047":{"t":"系统公告弹窗（独立模态弹窗组件）","m":"master_03","o":["frame_047_node-3006-8677_p1.png"]},"048":{"t":"公告中心（历史公告列表页）","m":"master_03","o":["frame_048_node-9118-18684_p1.png"]},"049":{"t":"客服（在线客服入口主 Tab 页）","m":"master_03","o":["frame_049_node-19017-34651_p1.png"]},"050":{"t":"在线客服（第三方客服 H5/WebView 空白容器页）","m":"master_03","o":["frame_050_node-19017-34665_p1.png"]},"051":{"t":"关于（企业信息聚合主 Tab 页）","m":"master_03","o":["frame_051_node-15083-24691_p1.png","frame_051_node-15083-24691_p2.png","frame_051_node-15083-24691_p3.png"]},"052":{"t":"公司简介（关于模块图文详情页）","m":"master_03","o":["frame_052_node-3006-14877_p1.png","frame_052_node-3006-14877_p2.png"]},"053":{"t":"行业前景（关于模块图文详情页）","m":"master_03","o":["frame_053_node-3149-29966_p1.png"]},"054":{"t":"安全保障（关于模块图文详情页）","m":"master_03","o":["frame_054_node-3149-29989_p1.png","frame_054_node-3149-29989_p2.png"]},"055":{"t":"公司资质（关于模块图文详情页）","m":"master_03","o":["frame_055_node-3149-30012_p1.png","frame_055_node-3149-30012_p2.png"]},"056":{"t":"投资中心 - 项目列表页（首屏完整态）","m":"master_04","o":["frame_056_node-3006-6369_p1.png","frame_056_node-3006-6369_p2.png"]},"057":{"t":"投资中心 - 列表滚动吸顶态示意页","m":"master_04","o":["frame_057_node-19510-20095_p1.png","frame_057_node-19510-20095_p2.png","frame_057_node-19510-20095_p3.png","frame_057_node-19510-20095_p4_deep.png","frame_057_node-19510-20095_p5_deep.png"]},"058":{"t":"产品详情（投资项目详情页）","m":"master_04","o":["frame_058_node-3006-6771_p1.png","frame_058_node-3006-6771_p2.png","frame_058_node-3006-6771_p3.png"]},"059":{"t":"认购详情（投资下单与优惠券核销页）","m":"master_04","o":["frame_059_node-3006-6783_p1.png","frame_059_node-3006-6783_p2.png","frame_059_node-3006-6783_p3.png"]},"060":{"t":"产品详情 - 投资相关中下段与底栏（局部裁切异常帧）","m":"master_04","o":["frame_060_node-3006-6300_p1.png"]},"061":{"t":"认购详情（股权/份数认购确认页）","m":"master_04","o":["frame_061_node-3006-6310_p1.png","frame_061_node-3006-6310_p2.png","frame_061_node-3006-6310_p3_deep.png"]},"062":{"t":"投资列表-拼团页（旧版样式）","m":"master_04","o":["frame_062_node-19068-22438_p1.png"]},"063":{"t":"投资中心-项目列表页（待开放态）","m":"master_04","o":["frame_063_node-3297-28287_p1.png"]},"064":{"t":"投资详情（待开放倒计时态）","m":"master_04","o":["frame_064_node-3006-6832_p1.png"]},"065":{"t":"投资中心-拼团列表页（新版进行中态）","m":"master_04","o":["frame_065_node-3006-6860_p1.png","frame_065_node-3006-6860_p2.png"]},"066":{"t":"投资详情-发起拼团页（含奖励规则与收益说明）","m":"master_04","o":["frame_066_node-3006-6874_p1.png","frame_066_node-3006-6874_p2.png","frame_066_node-3006-6874_p3.png","frame_066_node-3006-6874_p4_deep.png"]},"067":{"t":"投资详情-参与拼团页（含参与奖励提示）","m":"master_04","o":["frame_067_node-3006-6886_p1.png","frame_067_node-3006-6886_p2.png","frame_067_node-3006-6886_p3.png"]},"068":{"t":"空白深蓝占位画板（待确认空页 1）","m":"master_04","o":["frame_068_node-3006-6903_p1.png"]},"069":{"t":"空白深蓝占位画板（待确认空页 2）","m":"master_04","o":["frame_069_node-3006-6915_p1.png"]},"070":{"t":"认购详情（股权精简认购页）","m":"master_04","o":["frame_070_node-13663-17356_p1.png","frame_070_node-13663-17356_p2.png","frame_070_node-13663-17356_p3.png"]},"071":{"t":"个人中心-我的（完整 5-Tab 业务版）","m":"master_05","o":["frame_071_node-5048-15416_p1.png","frame_071_node-5048-15416_p2.png","frame_071_node-5048-15416_p3.png"]},"072":{"t":"个人中心-我的（4-Tab 首屏流光版）","m":"master_05","o":["frame_072_node-17108-22389_p1.png","frame_072_node-17108-22389_p2.png"]},"073":{"t":"产品精选弹窗（营销推荐浮层）","m":"master_05","o":["frame_073_node-3006-8693_p1.png"]},"074":{"t":"个人中心-我的（精简商城版 · 列表式安全中心）","m":"master_05","o":["frame_074_node-3051-54044_p1.png","frame_074_node-3051-54044_p2.png"]},"075":{"t":"个人中心-我的（精简商城版首屏定格）","m":"master_05","o":["frame_075_node-5420-24011_p1.png"]},"076":{"t":"独立组件碎片画板（常用功能卡片）","m":"master_05","o":["frame_076_node-15083-23557_p1.png"]},"077":{"t":"Figma 组件库与切图素材区画布","m":"master_05","o":["frame_077_node-3006-8937_full_wide.png","frame_077_node-3006-8937_p1.png","frame_077_node-3006-8937_p2.png"]},"078":{"t":"站内信列表页","m":"master_05","o":["frame_078_node-3051-53448_p1.png","frame_078_node-3051-53448_p2.png"]},"079":{"t":"账户详情页（余额与多维账户明细总览）","m":"master_05","o":["frame_079_node-3006-7986_p1.png","frame_079_node-3006-7986_p2.png"]},"080":{"t":"奖励与收益到提现余额明细页","m":"master_05","o":["frame_080_node-3404-18333_p1.png"]},"081":{"t":"奖励与收益到投资余额明细页","m":"master_05","o":["frame_081_node-3404-18671_p1.png"]},"082":{"t":"余额宝收益明细页","m":"master_05","o":["frame_082_node-3404-18897_p1.png"]},"083":{"t":"综合充值汇总弹窗","m":"master_05","o":["frame_083_node-3006-8251_p1.png","frame_083_node-3006-8251_p2.png"]},"084":{"t":"综合提现汇总弹窗","m":"master_05","o":["frame_084_node-3006-8279_p1.png"]},"085":{"t":"在线充值首页（未选充值方式）","m":"master_06","o":["frame_085_node-3308-32153_p1.png"]},"086":{"t":"选择充值方式底部弹窗","m":"master_06","o":["frame_086_node-9155-17906_p1.png"]},"087":{"t":"充值模块 UI 组件散件板（非业务页面）","m":"master_06","o":["frame_087_node-3006-7461_p1.png"]},"088":{"t":"在线充值（已选：在线客服充值）","m":"master_06","o":["frame_088_node-9155-19011_p1.png","frame_088_node-9155-19011_p2.png"]},"089":{"t":"在线充值（已选：支付宝在线充值）","m":"master_06","o":["frame_089_node-9155-19110_p1.png","frame_089_node-9155-19110_p2.png"]},"090":{"t":"在线充值（已选：微信在线充值）","m":"master_06","o":["frame_090_node-9155-19213_p1.png","frame_090_node-9155-19213_p2.png"]},"091":{"t":"在线充值（已选：USDT在线充值-自动到账）","m":"master_06","o":["frame_091_node-9155-19313_p1.png","frame_091_node-9155-19313_p2.png"]},"092":{"t":"在线充值（已选：USDT凭证提交-人工充值）","m":"master_06","o":["frame_092_node-9155-19609_p1.png","frame_092_node-9155-19609_p2.png"]},"093":{"t":"在线充值（USDT凭证提交-已填写态）","m":"master_06","o":["frame_093_node-9155-19893_p1.png","frame_093_node-9155-19893_p2.png"]},"094":{"t":"在线充值（银联人民币凭证提交-空表单态，渠道标题错用USDT）","m":"master_06","o":["frame_094_node-9155-20053_p1.png","frame_094_node-9155-20053_p2.png"]},"095":{"t":"在线充值（银联人民币凭证提交-已填写态完整页，渠道标题错用USDT）","m":"master_06","o":["frame_095_node-9155-20207_p0_top3.png","frame_095_node-9155-20207_p1.png"]},"096":{"t":"历史付款人选择底部弹窗","m":"master_06","o":["frame_096_node-9155-20451_p1.png"]},"097":{"t":"历史付款人底部弹窗（空状态）","m":"master_06","o":["frame_097_node-9155-20604_p1.png"]},"098":{"t":"充值记录列表页","m":"master_06","o":["frame_098_node-3006-7542_p1.png","frame_098_node-3006-7542_p2.png","frame_098_node-3006-7542_p3.png"]},"099":{"t":"站内转账页面（空表单态）","m":"master_07","o":["frame_099_node-3320-21224_p1.png","frame_099_node-3320-21224_p2.png","frame_099_node-3320-21224_p3.png"]},"100":{"t":"转账已提交结果页","m":"master_07","o":["frame_100_node-3322-22181_p1.png"]},"101":{"t":"转账记录页","m":"master_07","o":["frame_101_node-3320-21805_p1.png"]},"102":{"t":"提现主页（默认投资余额态）","m":"master_07","o":["frame_102_node-3320-19927_p1.png","frame_102_node-3320-19927_p2.png"]},"103":{"t":"选择提现方式弹窗（未绑定外部渠道态）","m":"master_07","o":["frame_103_node-3320-20836_p1.png"]},"104":{"t":"选择提现方式弹窗（全渠道已绑定态）","m":"master_07","o":["frame_104_node-3320-20000_p1.png"]},"105":{"t":"提现页（已选银行卡态）","m":"master_07","o":["frame_105_node-3320-20946_p1.png","frame_105_node-3320-20946_p2.png"]},"106":{"t":"提现申请已提交结果页","m":"master_07","o":["frame_106_node-3322-22251_p1.png"]},"107":{"t":"提现记录页","m":"master_07","o":["frame_107_node-3320-21712_p1.png"]},"108":{"t":"余额宝主页（活期复利理财）","m":"master_07","o":["frame_108_node-3006-9494_p1.png","frame_108_node-3006-9494_p2.png","frame_108_node-3006-9494_p3.png","frame_108_node-3006-9494_p7.png"]},"109":{"t":"复利计算器页","m":"master_07","o":["frame_109_node-3006-9553_p1.png"]},"110":{"t":"复利计算结果弹窗","m":"master_07","o":["frame_110_node-3006-9567_p1.png"]},"111":{"t":"余额宝-转入页","m":"master_07","o":["frame_111_node-3341-22388_p1.png"]},"112":{"t":"余额宝-转入成功页","m":"master_07","o":["frame_112_node-3341-22403_p1.png"]},"113":{"t":"余额宝-转出页","m":"master_07","o":["frame_113_node-3341-22441_p1.png"]},"114":{"t":"余额宝-转出成功页","m":"master_07","o":["frame_114_node-3341-22455_p1.png"]},"115":{"t":"我的投资页","m":"master_07","o":["frame_115_node-3341-24756_p1.png","frame_115_node-3341-24756_p2.png"]},"116":{"t":"我的团队主页（精简指标版）","m":"master_08","o":["frame_116_node-5455-23781_p1.png","frame_116_node-5455-23781_p2.png","frame_116_node-5455-23781_p3.png","frame_116_node-5455-23781_p4_deep.png","frame_116_node-5455-23781_p5_deep.png","frame_116_node-5455-23781_p6_deep.png"]},"117":{"t":"我的团队主页（完整高级指标版）","m":"master_08","o":["frame_117_node-5455-21419_p1.png","frame_117_node-5455-21419_p2.png","frame_117_node-5455-21419_p3.png","frame_117_node-5455-21419_p4_deep.png","frame_117_node-5455-21419_p5_deep.png"]},"118":{"t":"综合充值明细说明弹窗","m":"master_08","o":["frame_118_node-5470-17732_p1.png"]},"119":{"t":"综合提现明细说明弹窗","m":"master_08","o":["frame_119_node-5470-17762_p1.png"]},"120":{"t":"团队成员列表页","m":"master_08","o":["frame_120_node-5455-21363_p1.png","frame_120_node-5455-21363_p2.png","frame_120_node-5455-21363_p3.png","frame_120_node-5455-21363_p4_deep.png","frame_120_node-5455-21363_p5_deep.png","frame_120_node-5455-21363_p6_deep.png"]},"121":{"t":"团队成员（二层下级 - 搜索筛选态）","m":"master_08","o":["frame_121_node-5455-21381_p1.png"]},"122":{"t":"团队成员（三层下级 - 多成员列表态）","m":"master_08","o":["frame_122_node-5455-21390_p1.png"]},"123":{"t":"TA的一级成员（下级成员下钻列表页）","m":"master_08","o":["frame_123_node-5455-21401_p1.png"]},"124":{"t":"股权中心（主入口页）","m":"master_08","o":["frame_124_node-13686-17237_p1.png","frame_124_node-13686-17237_p2.png","frame_124_node-13686-17237_p3.png"]},"125":{"t":"股权质押（发起质押表单页）","m":"master_08","o":["frame_125_node-3006-9739_p1.png"]},"126":{"t":"股权合约（质押合约列表页）","m":"master_08","o":["frame_126_node-3006-9751_p1.png"]},"127":{"t":"股权交易（股权交易大厅）","m":"master_08","o":["frame_127_node-3006-9810_p1.png","frame_127_node-3006-9810_p2.png","frame_127_node-3006-9810_p3_deep.png"]},"128":{"t":"我的订单（股权交易订单列表页）","m":"master_08","o":["frame_128_node-3006-9819_p1.png"]},"129":{"t":"我要转让（股权限价交易页）","m":"master_08","o":["frame_129_node-3006-9846_p1.png","frame_129_node-3006-9846_p2.png"]},"130":{"t":"我要转让（股权市价交易页）","m":"master_09","o":["frame_130_node-3006-9876_p1.png","frame_130_node-3006-9876_p2.png"]},"131":{"t":"电子质押合约详情页（walmart 能量豆旧版模板残留）","m":"master_09","o":["frame_131_node-3006-9768_p1.png","frame_131_node-3006-9768_p2.png"]},"132":{"t":"资金/积分/奖券明细列表页（⚠️ 标题错写成“计算器”）","m":"master_09","o":["frame_132_node-3006-13689_p1.png"]},"133":{"t":"帮助文档 / 教程文章详情页","m":"master_09","o":["frame_133_node-3356-18572_p1.png"]},"134":{"t":"计算器（投资收益计算器 - 空表单态）","m":"master_09","o":["frame_134_node-3006-13824_p1.png"]},"135":{"t":"计算器（预计总收益结果弹窗）","m":"master_09","o":["frame_135_node-3006-13857_p1.png"]},"136":{"t":"代金券（单品类券列表页）","m":"master_09","o":["frame_136_node-15104-23934_p1.png","frame_136_node-15104-23934_p2.png"]},"137":{"t":"加息券（单品类券列表页）","m":"master_09","o":["frame_137_node-15104-24044_p1.png"]},"138":{"t":"折扣券（单品类券列表页）","m":"master_09","o":["frame_138_node-15104-24124_p1.png","frame_138_node-15104-24124_p2.png"]},"139":{"t":"券包（聚合卡券中心 - 已使用记录展示态）","m":"master_09","o":["frame_139_node-3006-13362_p1.png"]},"140":{"t":"券包（聚合卡券中心 - 待使用展示态）","m":"master_09","o":["frame_140_node-3006-13353_p1.png"]},"141":{"t":"单项奖励任务中心","m":"master_09","o":["frame_141_node-3006-14321_p1.png","frame_141_node-3006-14321_p2.png","frame_141_node-3006-14321_p6.png"]},"142":{"t":"空白画板（深蓝黑纯底色帧）","m":"master_09","o":["frame_142_node-3006-13319_p1.png"]},"143":{"t":"空白画板（深蓝黑纯底色帧）","m":"master_09","o":["frame_143_node-3006-13327_p1.png"]},"144":{"t":"无忧易贷（授信贷款主页）","m":"master_10","o":["frame_144_node-3006-13460_p1.png"]},"145":{"t":"贷款记录列表页","m":"master_10","o":["frame_145_node-3006-13520_p1.png"]},"146":{"t":"提前还款页","m":"master_10","o":["frame_146_node-3006-13526_p1.png"]},"147":{"t":"查看合同（项目投资协议与电子签名页）","m":"master_10","o":["frame_147_node-3006-13606_p1.png","frame_147_node-3006-13606_p2.png","frame_147_node-3006-13606_p3.png"]},"148":{"t":"查看合同 - 横屏手写签名板","m":"master_10","o":["frame_148_node-3006-13592_p1.png"]},"149":{"t":"申请还款页","m":"master_10","o":["frame_149_node-3006-13506_p1.png"]},"150":{"t":"还款记录列表页","m":"master_10","o":["frame_150_node-3006-13484_p1.png"]},"151":{"t":"使用密钥重置（重置登录密码）","m":"master_10","o":["frame_151_node-3006-10860_p1.png"]},"152":{"t":"修改登录密码（原密码方式 - 标题错配）","m":"master_10","o":["frame_152_node-3006-10908_p1.png"]},"153":{"t":"重置支付密码（验证 12 位密钥）","m":"master_10","o":["frame_153_node-3006-10788_p1.png","frame_153_node-3006-10788_p2.png","frame_153_node-3006-10788_p3.png"]},"154":{"t":"修改支付密码（输入原支付密码）","m":"master_10","o":["frame_154_node-3006-10813_p1.png","frame_154_node-3006-10813_p2.png"]},"155":{"t":"修改支付密码（输入新支付密码）","m":"master_10","o":["frame_155_node-3006-10835_p1.png","frame_155_node-3006-10835_p2.png"]},"156":{"t":"实名认证（资料提交表单页）","m":"master_10","o":["frame_156_node-3006-10956_p1.png"]},"157":{"t":"实名认证 - 已实名认证状态页","m":"master_10","o":["frame_157_node-3006-10987_p1.png"]},"158":{"t":"实名认证 - 实名资料审核中状态页","m":"master_10","o":["frame_158_node-3006-11004_p1.png"]},"159":{"t":"实名认证 - 审核失败状态页","m":"master_10","o":["frame_159_node-3006-11023_p1.png"]},"160":{"t":"提现管理（收款方式绑定列表页）","m":"master_11","o":["frame_160_node-3006-11079_p1.png"]},"161":{"t":"提现管理（账户列表页）","m":"master_11","o":["frame_161_node-5074-16853_p1.png"]},"162":{"t":"添加银行卡","m":"master_11","o":["frame_162_node-3006-11105_p1.png"]},"163":{"t":"添加支付宝","m":"master_11","o":["frame_163_node-3006-11154_p1.png"]},"164":{"t":"添加钱包地址（BSC 币安链）","m":"master_11","o":["frame_164_node-3368-27271_p1.png","frame_164_node-3368-27271_p2.png"]},"165":{"t":"地址管理（空状态）","m":"master_11","o":["frame_165_node-3006-10610_p1.png"]},"166":{"t":"地址管理（地址列表态）","m":"master_11","o":["frame_166_node-3006-10618_p1.png"]},"167":{"t":"新建收货地址（空表单禁用态）","m":"master_11","o":["frame_167_node-3006-10629_p1.png"]},"168":{"t":"选择所在地区（底部级联选择弹窗）","m":"master_11","o":["frame_168_node-3006-10718_p1.png"]},"169":{"t":"新建收货地址（已填写激活态）","m":"master_11","o":["frame_169_node-3006-10659_p1.png"]},"170":{"t":"支付密码输入弹窗（数字键盘）","m":"master_11","o":["frame_170_node-3006-10758_p1.png"]},"171":{"t":"我的密钥","m":"master_11","o":["frame_171_node-3006-10746_p1.png"]},"172":{"t":"版本升级（发现新版本初始态）","m":"master_11","o":["frame_172_node-3006-11211_p1.png"]},"173":{"t":"在线升级（升级进行中 25%）","m":"master_11","o":["frame_173_node-5387-16005_p1.png"]},"174":{"t":"在线升级（升级成功 100%）","m":"master_11","o":["frame_174_node-5387-16059_p1.png"]},"175":{"t":"版本升级（安装包下载选择页）","m":"master_11","o":["frame_175_node-3006-11235_p1.png"]},"176":{"t":"积分商城（商城首页）","m":"master_12","o":["frame_176_node-19178-20741_p1.png","frame_176_node-19178-20741_p2.png","frame_176_node-19178-20741_p3.png","frame_176_node-19178-20741_p4_deep.png"]},"177":{"t":"我的收藏","m":"master_12","o":["frame_177_node-3006-12223_p1.png"]},"178":{"t":"全部分类（商品分类列表页）","m":"master_12","o":["frame_178_node-3006-12236_p1.png","frame_178_node-3006-12236_p2.png","frame_178_node-3006-12236_p3.png","frame_178_node-3006-12236_p7.png"]},"179":{"t":"商品详情页（长图完整版，底部栏非吸底）","m":"master_12","o":["frame_179_node-3006-12128_p1.png","frame_179_node-3006-12128_p2.png"]},"180":{"t":"商品详情页（底部栏吸底固定态）","m":"master_12","o":["frame_180_node-3279-29810_p1.png"]},"181":{"t":"确认订单（积分兑换结算态）","m":"master_12","o":["frame_181_node-3006-12035_p1.png"]},"182":{"t":"确认订单（USDT 结算态）","m":"master_12","o":["frame_182_node-3006-12078_p1.png"]},"183":{"t":"积分兑换现金","m":"master_12","o":["frame_183_node-3006-12090_p1.png"]},"184":{"t":"积分明细（带分类图标版）","m":"master_12","o":["frame_184_node-3006-12106_p1.png"]},"185":{"t":"积分明细（无图标纯文本版）","m":"master_12","o":["frame_185_node-3404-17844_p1.png"]},"186":{"t":"商品详情页（商城/积分兑换）","m":"master_12","o":["frame_186_node-3280-30052_p1.png"]},"187":{"t":"购物车（常规单选结算态）","m":"master_13","o":["frame_187_node-3006-12428_p1.png"]},"188":{"t":"购物车（全选双结算按钮态）","m":"master_13","o":["frame_188_node-3006-12461_p1.png"]},"189":{"t":"购物车（管理/批量删除态）","m":"master_13","o":["frame_189_node-3006-12481_p1.png"]},"190":{"t":"我的订单列表（占位标题稿 A）","m":"master_13","o":["frame_190_node-3006-12606_p1.png"]},"191":{"t":"我的订单列表（占位标题稿 B / 冗余副本）","m":"master_13","o":["frame_191_node-3280-30176_p1.png"]},"192":{"t":"邀请好友 — 机型选择入口页","m":"master_13","o":["frame_192_node-5084-16169_p1.png"]},"193":{"t":"邀请好友 — Android 邀请码与链接详情页","m":"master_13","o":["frame_193_node-5084-16406_p1.png"]},"194":{"t":"邀请好友 — 复制成功 Toast 反馈态","m":"master_13","o":["frame_194_node-5084-16437_p1.png"]},"195":{"t":"研发备注说明页（一键复制分享文本模板）","m":"master_13","o":["frame_195_node-5084-16469_p1.png"]},"196":{"t":"邀请好友 — 底部表单拆件稿（无头图残件）","m":"master_13","o":["frame_196_node-5084-25357_p1.png"]},"197":{"t":"邀请好友 — 专属二维码邀请海报预览/保存页","m":"master_13","o":["frame_197_node-5084-16072_p1.png"]},"198":{"t":"下载 IM APP — 机型选择入口页","m":"master_13","o":["frame_198_node-5084-16695_p1.png","frame_198_node-5084-16695_p2.png"]},"199":{"t":"Android 下载链接详情页（打开/分享）","m":"master_13","o":["frame_199_node-5442-15777_p1.png"]},"200":{"t":"Android 下载链接详情页（复制成功 Toast 反馈态）","m":"master_13","o":["frame_200_node-5442-15805_p1.png"]},"201":{"t":"下载 IM APP 二维码分享弹窗","m":"master_13","o":["frame_201_node-5442-15948_p1.png"]},"202":{"t":"每日签到主页","m":"master_14","o":["frame_202_node-3168-17445_p1.png","frame_202_node-3168-17445_p2.png"]},"203":{"t":"签到成功弹窗","m":"master_14","o":["frame_203_node-3168-17547_p1.png"]},"204":{"t":"签到成功弹窗（重复态/复本）","m":"master_14","o":["frame_204_node-3168-17558_p1.png"]},"205":{"t":"签到记录页","m":"master_14","o":["frame_205_node-3168-17568_p1.png"]},"206":{"t":"会员等级详情（普通会员态）","m":"master_14","o":["frame_206_node-3302-17594_p1.png","frame_206_node-3302-17594_p2.png"]},"207":{"t":"会员等级详情（一星会员态）","m":"master_14","o":["frame_207_node-3006-11348_p1.png"]},"208":{"t":"会员等级详情（二星会员态）","m":"master_14","o":["frame_208_node-3006-11354_p1.png","frame_208_node-3006-11354_p2.png"]},"209":{"t":"会员等级详情（三星会员态）","m":"master_14","o":["frame_209_node-3006-11360_p1.png","frame_209_node-3006-11360_p2.png"]},"210":{"t":"会员等级详情（四星会员态）","m":"master_14","o":["frame_210_node-5386-15131_p1.png","frame_210_node-5386-15131_p2.png"]},"211":{"t":"会员等级详情（五星会员 — 当前等级态）","m":"master_14","o":["frame_211_node-3399-27571_p1.png","frame_211_node-3399-27571_p2.png"]},"212":{"t":"会员等级详情（六星会员 — 待解锁态）","m":"master_14","o":["frame_212_node-3399-27710_p1.png"]},"213":{"t":"会员等级详情（七星会员 — 待解锁态）","m":"master_14","o":["frame_213_node-5229-16096_p1.png"]},"214":{"t":"VIP 会员等级制度总览页","m":"master_14","o":["frame_214_node-3006-11435_p1.png","frame_214_node-3006-11435_p2.png","frame_214_node-3006-11435_p6.png","frame_214_node-3006-11435_p7.png"]},"215":{"t":"会员等级 3D 皇冠徽章组件集（Figma Component Set）","m":"master_14","o":["frame_215_node-3006-11448_p1.png","frame_215_node-3006-11448_p2.png","frame_215_node-3006-11448_p3.png"]},"216":{"t":"团长等级详情（无团长身份态）","m":"master_15","o":["frame_216_node-3006-11713_p1.png"]},"217":{"t":"团长等级详情（新锐团长态）","m":"master_15","o":["frame_217_node-3006-11719_p1.png"]},"218":{"t":"团长等级详情（精进团长态）","m":"master_15","o":["frame_218_node-3006-11725_p1.png"]},"219":{"t":"团长等级详情（中坚团长态）","m":"master_15","o":["frame_219_node-3006-11731_p1.png","frame_219_node-3006-11731_p2.png"]},"220":{"t":"团长等级详情（卓越团长态）","m":"master_15","o":["frame_220_node-9140-19634_p1.png"]},"221":{"t":"团长等级中心（凌云团长·待解锁评估页）","m":"master_15","o":["frame_221_node-9149-16353_p1.png"]},"222":{"t":"团队等级奖励详情页（一级团长）","m":"master_15","o":["frame_222_node-3006-11870_p1.png","frame_222_node-3006-11870_p2.png"]},"223":{"t":"幸运抽大奖（十二宫格转盘抽奖主活动页）","m":"master_15","o":["frame_223_node-3006-14682_p1.png","frame_223_node-3006-14682_p2.png","frame_223_node-3006-14682_p3.png"]},"224":{"t":"抽奖记录列表页","m":"master_15","o":["frame_224_node-3006-14754_p1.png","frame_224_node-3006-14754_p2.png"]},"225":{"t":"购买抽奖次数弹窗（余额充足·可购买态）","m":"master_15","o":["frame_225_node-3349-20026_p1.png"]},"226":{"t":"购买抽奖次数弹窗（余额不足·去充值态）","m":"master_15","o":["frame_226_node-3349-20052_p1.png"]},"227":{"t":"抽奖结果弹窗（未中奖·谢谢参与）","m":"master_15","o":["frame_227_node-3349-20247_p1.png"]},"228":{"t":"实物中奖弹窗（无收货地址·禁用态）","m":"master_15","o":["frame_228_node-3349-20198_p1.png","frame_228_node-3349-20198_p2.png"]},"229":{"t":"实物中奖弹窗（已选收货地址态）","m":"master_15","o":["frame_229_node-3349-20222_p1.png"]}};
  /* SEMANTIC_ROUTES：页面级 > 母版家族级 > 全局；动作 = 页码 | @back | @close | @confirm | @toast:文案[>页码] */
  var SEMANTIC_ROUTES = {"global":[["^(在线充值|去充值|立即充值|充值中心|充值)$","085"],["^充值记录$","098"],["^客服充值$","088"],["^提现记录$","107"],["^(去提现|立即提现|资金提现|提现)$","102"],["^转账记录$","101"],["^(站内转账|去转账|立即转账|转账)$","099"],["^(余额宝转入|转入)$","111"],["^(余额宝转出|转出)$","113"],["^(余额宝|活期理财)$","108"],["^复利计算(器)?$","109"],["^(收益计算器|投资计算器|计算器)$","134"],["^(账户详情|我的账户)$","079"],["^(资金明细|收益明细|明细)$","132"],["^(我的投资|投资记录)$","115"],["^(投资中心|去投资|项目列表)$","056"],["^(立即投资|立即认购|去认购|认购|立即购买|去购买)$","059"],["^(发起拼团|我要拼团)$","066"],["^(参与拼团|去拼团|立即参团|去参团)$","067"],["^拼团(列表|中心)?$","065"],["^待开放","063"],["^(股权中心|我的股权)$","124"],["^(股权质押|去质押|立即质押)$","125"],["^(股权合约|赎回合同)$","126"],["^(交易大厅|股权交易)$","127"],["^(限价转让|限价交易|我要转让)$","129"],["^(市价转让|市价交易)$","130"],["^提前还款$","146"],["^(申请还款|立即还款|去还款|还款)$","149"],["^还款记录$","150"],["^(查看合同|合同详情|电子合同)$","147"],["^(重新签名|去签名|手写签名)$","148"],["^下载合同$","@toast:合同已开始下载"],["^(无忧易贷|去贷款|立即借款|申请贷款)$","144"],["^贷款记录$","145"],["^去使用$","056"],["^(去领取|立即领取|领取奖励|领取)$","141"],["^(去兑换|立即兑换|兑换)$","183"],["^积分兑换$","181"],["^积分明细$","184"],["^(代金券)$","136"],["^(加息券)$","137"],["^(折扣券)$","138"],["^(券包|我的券包)$","139"],["^(任务中心|做任务|去完成)$","141"],["^(积分商城|去商城|逛商城)$","176"],["^(购物车|加入购物车|加购)$","187"],["^(我的订单|订单中心|全部订单)$","190"],["^(我的收藏|收藏夹)$","177"],["^(全部分类|商品分类)$","178"],["^(商品详情|查看商品)$","180"],["^立即结算$","182"],["^(新建收货地址|新建地址|新增地址|新增收货地址)$","167"],["^(修改地址|编辑地址)$","169"],["^(收货地址|地址管理)$","165"],["^添加银行卡$","162"],["^添加支付宝$","163"],["^(添加钱包|添加钱包地址|添加地址)$","164"],["^(提现账户|收款账户|提现管理)$","160"],["^(实名认证|去认证|立即认证)$","156"],["^(修改登录密码|登录密码)$","152"],["^(修改支付密码|支付密码)$","154"],["^(使用密钥重置|密钥重置|忘记支付密码)$","151"],["^(我的密钥|查看密钥)$","171"],["^(版本升级|检查更新|在线升级)$","172"],["^(个人中心|我的)$","074"],["^(邀请好友|立即邀请|去邀请)$","192"],["^(下载\\s*IM\\s*APP|去下载)$","198"],["^(在线客服|联系在线客服)$","050"],["^(联系客服|客服中心|客服)$","049"],["^(帮助教程|常见问题|如何获取.*|帮助中心|使用教程)$","133"],["^(站内信|消息中心|我的消息)$","078"],["^(系统公告|公告中心|更多公告)$","048"],["^(新闻资讯|更多资讯)$","043"],["^(知识学堂|更多问答)$","045"],["^(关于我们|关于)$","051"],["^公司简介$","052"],["^行业前景$","053"],["^(安全保障|资金保障)$","042"],["^公司资质$","055"],["^(会员等级|我的等级)$","206"],["^(VIP制度|VIP 制度|VIP特权|会员权益)$","214"],["^(团长等级|我的团长)$","216"],["^团队奖励$","222"],["^(我的团队|团队中心)$","116"],["^团队成员$","120"],["^(幸运抽奖|去抽奖|抽大奖|立即抽奖)$","223"],["^(抽奖记录|中奖记录)$","224"],["^(买次数|购买次数|增加次数)$","225"],["^(每日签到|去签到)$","202"],["^签到记录$","205"],["^(商城首页|首页|返回首页|回到首页)$","020"],["^(去登录|立即登录|返回登录)$","002"],["^(立即注册|去注册|注册账号)$","004"],["^(忘记密码|忘记登录密码)\\??$","006"],["^(搜索|全局搜索)$","017"],["^\\+\\d+","@toast:区号选择（演示）"],["^@\\S+","@toast:邮箱后缀选择（演示）"],["^按日期筛选","@toast:日期筛选（演示）"],["^请选择","@toast:请在弹层中选择（演示）"],["^(返回|返回上一页|上一步)$","@back"],["^(取消|关闭|我知道了|知道了|稍后再说|暂不)$","@close"],["^(确认|确定|完成|好的|好)$","@confirm"]],"family":{"master_04":[["^(详情|查看详情|项目详情|查看)$","058"],["^(提交|确认认购|立即支付|确认支付)$","@toast:认购提交成功>115"]],"master_09":[["^(详情|查看详情)$","136"]],"master_12":[["^(详情|查看详情|查看)$","180"],["^(立即购买|现金购买)$","182"],["^立即兑换$","181"]],"master_13":[["^(详情|查看详情|查看)$","180"],["^现金购买$","182"],["^积分兑换$","181"],["^(去付款|立即付款)$","181"]],"master_14":[["^(升级|去升级|立即升级)$","056"]],"master_15":[["^(去充值|充值)$","085"],["^(再来一次|再抽一次|继续抽奖)$","223"]]},"page":{"002":[["^(登录|登 录)$","@toast:登录成功>020"]],"003":[["^(登录|登 录)$","@toast:登录成功>020"]],"004":[["^(创建账户|注册)$","@toast:注册成功>002"]],"005":[["^(创建账户|注册)$","@toast:注册成功>002"]],"007":[["^(下一步|验证|提交)$","012"]],"008":[["^(下一步|获取验证码|发送验证码)$","009"]],"009":[["^(下一步|验证|提交)$","011"]],"010":[["^(去登录|返回登录|登录)$","002"]],"011":[["^(确认|提交|重置密码|确定)$","010"]],"012":[["^(验证|下一步|提交)$","013"]],"013":[["^(验证|下一步|提交)$","014"]],"014":[["^(下一步|确定|完成|验证)$","010"]],"058":[["^(立即认购|认购|立即投资|立即购买)$","059"],["拼团","066"]],"059":[["^(立即支付|确认认购|提交订单|确认支付|支付|提交)$","@toast:认购成功>115"]],"061":[["^(立即支付|确认认购|提交订单|确认支付|支付|提交)$","@toast:认购成功>115"]],"064":[["^(提醒我|开售提醒)$","@toast:已设置开售提醒"]],"070":[["^(立即支付|确认认购|提交订单|确认支付|支付|提交)$","@toast:认购成功>115"]],"085":[["^(提交|立即充值|下一步|确认充值)$","@toast:充值申请已提交>098"]],"088":[["^(提交|确认|立即充值)$","@toast:已联系客服>050"]],"099":[["^(确认转账|转账|提交|下一步)$","@toast:转账已提交>100"]],"102":[["^(提现|立即提现|确认提现|提交)$","@toast:提现申请已提交>106"]],"105":[["^(提现|立即提现|确认提现|提交)$","@toast:提现申请已提交>106"]],"109":[["^(开始计算|立即计算|计算)$","110"]],"111":[["^(确认转入|转入|确定)$","@toast:转入成功>112"]],"113":[["^(确认转出|转出|确定)$","@toast:转出成功>114"]],"134":[["^(开始计算|立即计算|计算)$","135"]],"144":[["^(立即借款|申请贷款|立即申请|借款)$","@toast:借款申请已提交>145"]],"146":[["^(确认还款|提前还款|立即还款|提交)$","@toast:提前还款已提交>150"]],"149":[["^(确认还款|申请还款|立即还款|提交)$","@toast:还款申请已提交>150"]],"156":[["^(提交|提交认证|提交审核)$","158"]],"160":[["^添加$","162"]],"162":[["^(提交|保存|确认添加)$","@toast:银行卡添加成功>161"]],"163":[["^(提交|保存|确认添加)$","@toast:支付宝添加成功>161"]],"164":[["^(提交|保存|确认添加)$","@toast:钱包地址添加成功>161"]],"167":[["^(保存|保存地址)$","@toast:地址已保存>166"]],"169":[["^(保存|保存地址)$","@toast:地址已保存>166"]],"173":[["^完成$","@toast:升级进行中，请稍候"]],"175":[["(下载)","@toast:安装包已开始下载"]],"181":[["^(立即兑换|提交订单|立即支付)$","170"]],"182":[["^(立即兑换|提交订单|立即支付)$","170"]],"197":[["保存","@toast:邀请图已保存到相册"]],"199":[["^打开下载链接$","@toast:正在打开下载链接"]],"200":[["^打开下载链接$","@toast:正在打开下载链接"]],"201":[["保存","@toast:邀请图已保存到相册"]],"202":[["^(签到|立即签到)$","203"]],"203":[["^(签到|立即签到)$","@toast:签到成功>205"]],"204":[["^(签到|立即签到)$","@toast:今日已签到>205"]],"223":[["^GO$","@toast:抽奖中，请稍候>227"]],"225":[["^(确认购买|立即购买|购买)$","@toast:购买成功>223"]],"226":[["^(去充值|立即充值)$","085"]],"227":[["^(再抽一次|继续抽奖|好的|知道了)$","223"]],"228":[["^(确定|确认领取|立即领取)$","@toast:已提交收货信息>224"]],"229":[["^(确定|确认领取|立即领取)$","@toast:已提交收货信息>224"]]},"feedback":[["提交|保存|确认|确定|完成","操作成功"],["删除|移出|清空","已删除"],["下载","已开始下载"],["分享|邀请图","已生成并保存"],["上传","请选择文件（演示）"],["签到","签到成功"],["兑换","兑换成功"],["领取","领取成功"],["复制","已复制"],["发送|获取验证码","验证码已发送"],["重写|重置|重新","已重置"],["全选","已全选"]]};
  /*@@DATA_END@@*/

  /* ------------------------------------------------------------------ 基础工具 */
  var IS_TOP = (function () { try { return window.self === window.top; } catch (e) { return false; } })();
  var DOC = document;
  var ROOT_URL = (function () {
    var s = DOC.currentScript;
    if (!s) {
      var all = DOC.getElementsByTagName("script");
      for (var i = all.length - 1; i >= 0; i--) {
        if (/interaction-engine\.js/.test(all[i].src || "")) { s = all[i]; break; }
      }
    }
    var src = (s && s.src) || "";
    return src ? src.replace(/interaction-engine\.js.*$/, "") : "../";
  })();
  var STACK_KEY = "zzy.nav.stack.v1";
  var BACK_KEY = "zzy.nav.backto.v1";
  var CMP_KEY = "zzy.compare.open.v1";
  var CMP_FIT_KEY = "zzy.compare.fit.v1";

  function ss(op, k, v) {
    try {
      if (op === "get") { return window.sessionStorage.getItem(k); }
      if (op === "set") { window.sessionStorage.setItem(k, v); return v; }
      if (op === "del") { window.sessionStorage.removeItem(k); }
    } catch (e) { /* 隐私模式 / 禁用存储时静默降级 */ }
    return null;
  }
  function pad3(n) { n = String(n); while (n.length < 3) { n = "0" + n; } return n; }
  function curFile() {
    var p = decodeURIComponent(location.pathname || "");
    return p.substring(p.lastIndexOf("/") + 1);
  }
  function curId() {
    var b = DOC.body && DOC.body.getAttribute("data-page-id");
    if (b) { return pad3(b); }
    var m = /frame_(\d{3})\.html/.exec(curFile());
    return m ? m[1] : "";
  }
  function pageUrl(id) { return ROOT_URL + "pages/frame_" + pad3(id) + ".html"; }
  function fileOf(url) {
    if (!url) { return ""; }
    var u = String(url).split("#")[0].split("?")[0];
    return decodeURIComponent(u.substring(u.lastIndexOf("/") + 1));
  }
  function go(url) { if (url) { window.location.href = url; } }
  function textOf(el) {
    if (!el) { return ""; }
    var c = el.cloneNode(true), icons = c.querySelectorAll(".ms, svg, i.material-icons, .material-symbols-outlined");
    for (var i = 0; i < icons.length; i++) { icons[i].parentNode.removeChild(icons[i]); }
    var t = (c.textContent || "").replace(/\s+/g, " ").trim();
    return t || (el.getAttribute("aria-label") || "").trim();
  }

  /* ------------------------------------------------------------------ Toast（海军蓝） */
  var toastEl = null, toastTimer = 0;
  function toast(msg, ms) {
    if (!DOC.body) { return; }
    if (!toastEl) {
      toastEl = DOC.createElement("div");
      toastEl.className = "zzy-toast zzy-ui";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      DOC.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.setAttribute("data-show", "1");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.removeAttribute("data-show"); }, ms || 1800);
  }

  /* ------------------------------------------------------------------ 历史返回栈 */
  function readStack() {
    try { var a = JSON.parse(ss("get", STACK_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function writeStack(s) { ss("set", STACK_KEY, JSON.stringify(s.slice(-80))); }
  function clearStack() { ss("del", STACK_KEY); ss("del", BACK_KEY); }

  function initStack() {
    if (!IS_TOP) { return; }
    var cur = curFile(), s = readStack(), backTo = ss("get", BACK_KEY), type = "navigate";
    try {
      var nav = window.performance && performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
      if (nav && nav.type) { type = nav.type; }
    } catch (e) { /* ignore */ }
    var idx = s.lastIndexOf(cur);
    if (backTo) {
      ss("del", BACK_KEY);
      if (idx >= 0) { s = s.slice(0, idx + 1); } else { s.push(cur); }
    } else if (type === "reload") {
      if (s[s.length - 1] !== cur) { s.push(cur); }
    } else if (type === "back_forward") {
      if (idx >= 0) { s = s.slice(0, idx + 1); } else { s.push(cur); }
    } else if (s[s.length - 1] !== cur) {
      s.push(cur);
    }
    writeStack(s);
  }

  /** 真实逐级回退：弹出当前页，回到上一条浏览记录；栈空则 fallback 或 ../index.html */
  function goBack(fallback) {
    var s = readStack(), cur = curFile();
    while (s.length && s[s.length - 1] === cur) { s.pop(); }
    if (s.length) {
      var prev = s[s.length - 1];
      writeStack(s);
      ss("set", BACK_KEY, prev);
      go(ROOT_URL + "pages/" + encodeURIComponent(prev).replace(/%2F/g, "/"));
      return;
    }
    var fb = fallback && String(fallback).trim();
    if (!fb || /index\.html/.test(fb)) { clearStack(); go(ROOT_URL + "index.html"); return; }
    go(fb);
  }

  /** 关闭/返回类控件的跳转：若目标恰是上一条浏览记录，则等价于“返回”，避免栈中出现 A→B→A 的假环 */
  function goClose(url) {
    var s = readStack(), cur = curFile(), tgt = fileOf(url);
    while (s.length && s[s.length - 1] === cur) { s.pop(); }
    if (tgt && s.length && s[s.length - 1] === tgt) { goBack(url); return; }
    go(url);
  }

  /* ------------------------------------------------------------------ 弹窗 / 抽屉 */
  var MODAL_SEL = "[data-modal], .overlay, .modal-overlay, .sheet-overlay";
  function showBox(box) { if (box) { box.hidden = false; box.removeAttribute("hidden"); } }
  function hideBox(box) { if (box) { box.hidden = true; } }
  function modalOf(el) { return el && el.closest ? el.closest(MODAL_SEL) : null; }
  function closeUrlOf(box) {
    var c = box && box.querySelector("[data-close]");
    var v = c && c.getAttribute("data-close");
    return v ? v : "";
  }
  function dismissBox(box) {
    var url = closeUrlOf(box);
    if (url) { goClose(url); } else { hideBox(box); }
  }
  function visibleModals() {
    var all = DOC.querySelectorAll("[data-modal]"), out = [];
    for (var i = 0; i < all.length; i++) {
      if (!all[i].hidden && !all[i].closest(".zzy-ui")) { out.push(all[i]); }
    }
    return out;
  }

  /* ------------------------------------------------------------------ 复制 */
  function copyText(text) {
    function legacy() {
      try {
        var ta = DOC.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.opacity = "0"; ta.style.pointerEvents = "none";
        DOC.body.appendChild(ta); ta.select();
        DOC.execCommand("copy");
        DOC.body.removeChild(ta);
      } catch (e) { /* ignore */ }
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).catch(legacy);
    } else { legacy(); }
  }

  /* ------------------------------------------------------------------ 页内 Tab / 面板同步 */
  function syncPanels(group) {
    var name = group.getAttribute("data-tabs");
    if (!name) { return; }
    var act = group.querySelector("[data-tab].is-active") || group.querySelector("[data-tab]");
    if (!act) { return; }
    var panels = DOC.querySelectorAll('[data-panel-for="' + name + '"]');
    for (var i = 0; i < panels.length; i++) {
      panels[i].hidden = panels[i].getAttribute("data-panel") !== act.getAttribute("data-tab");
    }
  }
  function initTabs() {
    var gs = DOC.querySelectorAll("[data-tabs]");
    for (var i = 0; i < gs.length; i++) { syncPanels(gs[i]); }
  }

  /* ------------------------------------------------------------------ 语义路由 */
  var rxCache = {};
  function rx(src) { return rxCache[src] || (rxCache[src] = new RegExp(src)); }
  function matchRules(list, text) {
    for (var i = 0; list && i < list.length; i++) {
      if (rx(list[i][0]).test(text)) { return list[i][1]; }
    }
    return null;
  }
  /** 依「页面 → 母版家族 → 全局」优先级，按按钮文案查路由动作 */
  function resolveSemantic(text) {
    var pid = curId(), fam = (DOC.body && DOC.body.getAttribute("data-family")) || (PAGE_META[pid] && PAGE_META[pid].m) || "";
    return matchRules(SEMANTIC_ROUTES.page[pid], text) ||
      matchRules(SEMANTIC_ROUTES.family[fam], text) ||
      matchRules(SEMANTIC_ROUTES.global, text);
  }
  function feedbackFor(text) {
    var m = matchRules(SEMANTIC_ROUTES.feedback, text);
    return m || ("已触发「" + text + "」");
  }
  /** 执行路由动作：页码 / @back / @close / @confirm / @toast:文案[>页码] */
  function runAction(act, el, text) {
    if (!act) { return false; }
    if (/^\d{3}$/.test(act)) { go(pageUrl(act)); return true; }
    if (act === "@back") { goBack(el && el.getAttribute("data-back")); return true; }
    if (act === "@close") {
      var box = modalOf(el);
      if (box) { dismissBox(box); } else { goBack(); }
      return true;
    }
    if (act === "@confirm") {
      var b2 = modalOf(el);
      if (b2) { dismissBox(b2); toast("已确认"); } else { toast(feedbackFor(text)); }
      return true;
    }
    if (act.indexOf("@toast:") === 0) {
      var body = act.substring(7), to = "", p = body.lastIndexOf(">");
      if (p >= 0 && /^\d{3}$/.test(body.substring(p + 1))) { to = body.substring(p + 1); body = body.substring(0, p); }
      toast(body);
      if (to) { setTimeout(function () { go(pageUrl(to)); }, 900); }
      return true;
    }
    return false;
  }

  var PAGE_HANDLED = "[data-key],[data-del],[data-select-all],[data-cart-item],[data-filter],[data-upload],[data-save]," +
    "[data-slot],[data-dir],[data-opt],[data-need],[data-pad-target],[data-cells],[data-area-tab],[data-addr]," +
    "[data-order-status],[data-cat],[data-list],[data-step],[data-stepper],[data-tab],[data-radio],[data-toggle]";
  var BTN_SEL = 'button, [role="button"], [class*="btn-"], .link-action, [class*="-btn"]';
  /* 页面自带内联脚本且按钮带 id，说明该按钮由页面自行处理，引擎兜底让位（点击时惰性检测，兼容脚本顺序） */
  function pageHasScript() {
    var list = DOC.scripts;
    for (var i = 0; i < list.length; i++) {
      if (!list[i].src && /addEventListener|onclick/.test(list[i].textContent || "")) { return true; }
    }
    return false;
  }

  /** 无显式绑定控件的兜底：语义路由 → 弹窗内通用关闭/确认 → 微交互 Toast */
  function fallbackClick(t, e) {
    var el = t.closest(BTN_SEL);
    if (!el || el.closest("a[href]") || el.closest(".zzy-ui")) { return false; }
    if (e.defaultPrevented || el.closest(PAGE_HANDLED)) { return false; }
    if (el.id && pageHasScript()) { return false; }
    var text = textOf(el);
    if (!text || text.length > 24 || /^\d(?:[A-Z]{3,4})?$/.test(text)) { return false; }
    if (el.disabled || el.classList.contains("is-disabled") || el.getAttribute("aria-disabled") === "true") {
      toast("请先完成必填信息");
      return true;
    }
    var act = resolveSemantic(text);
    if (!act && modalOf(el)) {
      if (/^(取消|关闭|我知道了|知道了|返回|稍后再说|暂不)$/.test(text)) { act = "@close"; }
      else if (/^(确认|确定|完成|好的|好)$/.test(text)) { act = "@confirm"; }
    }
    if (runAction(act, el, text)) { return true; }
    toast(feedbackFor(text));
    return true;
  }

  /* ------------------------------------------------------------------ 全局点击委托 */
  DOC.addEventListener("click", function (e) {
    var t = e.target, el;
    if (!t || !t.closest || t.closest(".zzy-ui")) { return; }
    if (window.__ZZY_EDITING__) { return; }

    /* 遮罩点击关闭：仅当点中遮罩本身，且该遮罩是“可关闭”的弹窗（data-modal 或内含 data-close） */
    var mask = t.closest(MODAL_SEL);
    if (mask && t === mask && (mask.hasAttribute("data-modal") || mask.querySelector("[data-close]"))) {
      dismissBox(mask);
      return;
    }

    if ((el = t.closest("[data-back]"))) {
      e.preventDefault();
      goBack(el.getAttribute("data-back"));
      return;
    }
    if ((el = t.closest("[data-close]"))) {
      e.preventDefault();
      var to = el.getAttribute("data-close"), m = modalOf(el);
      if (to) { goClose(to); return; }
      if (m) { hideBox(m); return; }
      goBack();
      return;
    }
    if ((el = t.closest("[data-open]"))) {
      e.preventDefault();
      showBox(DOC.getElementById(el.getAttribute("data-open")));
      return;
    }
    if ((el = t.closest("[data-tab]"))) {
      var g = el.closest("[data-tabs]");
      if (g) {
        var tabs = g.querySelectorAll("[data-tab]");
        for (var i = 0; i < tabs.length; i++) { tabs[i].classList.toggle("is-active", tabs[i] === el); }
        syncPanels(g);
      }
      var th = el.getAttribute("data-href");
      if (th) { e.preventDefault(); go(th); }
      return;
    }
    if ((el = t.closest("[data-step]"))) {
      var st = el.closest("[data-stepper]"), v = st && st.querySelector("[data-step-value]");
      if (v) {
        var min = parseInt(st.getAttribute("data-min") || "1", 10);
        var maxA = st.getAttribute("data-max"), max = maxA ? parseInt(maxA, 10) : Infinity;
        var cur = parseInt(v.tagName === "INPUT" ? v.value : v.textContent, 10) || min;
        var n = Math.min(max, Math.max(min, cur + (parseInt(el.getAttribute("data-step"), 10) || 0)));
        if (v.tagName === "INPUT") { v.value = n; } else { v.textContent = n; }
      }
      return;
    }
    if ((el = t.closest("[data-toggle-password]"))) {
      var ip = DOC.getElementById(el.getAttribute("data-toggle-password"));
      if (ip) { ip.type = ip.type === "password" ? "text" : "password"; }
      el.classList.toggle("is-on");
      return;
    }
    if ((el = t.closest("[data-clear-input]"))) {
      var cip = DOC.getElementById(el.getAttribute("data-clear-input"));
      if (cip) {
        cip.value = "";
        cip.dispatchEvent(new Event("input", { bubbles: true }));
        cip.focus();
      }
      var chref = el.getAttribute("data-href");
      if (chref) { go(chref); }
      return;
    }
    if ((el = t.closest("[data-radio]"))) {
      var rg = el.getAttribute("data-radio"), rs = DOC.querySelectorAll('[data-radio="' + rg + '"]');
      for (var r = 0; r < rs.length; r++) { rs[r].classList.toggle("is-on", rs[r] === el); }
      var rh = el.getAttribute("data-href");
      if (rh) { go(rh); }
      return;
    }
    if ((el = t.closest("[data-toggle]"))) {
      el.classList.toggle("is-on");
      return;
    }
    if ((el = t.closest("[data-copy]"))) {
      var label = textOf(el), ch = el.getAttribute("data-href");
      copyText(el.getAttribute("data-copy"));
      if (!/下载/.test(label)) { toast(el.getAttribute("data-copy-toast") || "已复制"); }
      if (ch) { setTimeout(function () { go(ch); }, 520); }
      return;
    }
    if ((el = t.closest("[data-href]")) && !t.closest("a[href]")) {
      go(el.getAttribute("data-href"));
      return;
    }
    if ((el = t.closest('a[href="#"], a[href=""]'))) {
      e.preventDefault();
      toast("功能演示中：" + (textOf(el) || "该入口"));
      return;
    }
    fallbackClick(t, e);
  });

  /* ------------------------------------------------------------------ Esc 关闭弹窗 */
  function typing(e) {
    var t = e.target, tag = t && t.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable);
  }
  DOC.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !e.defaultPrevented) {
      var dlm = DOC.getElementById("zzy-dl-modal");
      if (dlm && dlm.getAttribute("data-open") === "true") { dlm.removeAttribute("data-open"); return; }
      if (window.ZZY_STUDIO && typeof window.ZZY_STUDIO.isOpen === "function" && window.ZZY_STUDIO.isOpen()) {
        window.ZZY_STUDIO.toggleEditor(false);
        return;
      }
      if (cmpOpen) { setCompare(false); return; }
      var vm = visibleModals();
      if (vm.length) { dismissBox(vm[vm.length - 1]); }
    }
  });

  /* ------------------------------------------------------------------ 注入样式（仅 var(--*)，纯浅色 Cobalt & Champagne Gold） */
  var CSS = [
    ":root{--zzy-bar-h:48px;--zzy-cmp-w:min(46vw,560px)}",
    "html.zzy-play body{padding-top:var(--zzy-bar-h);background:var(--bg-backdrop)}",
    "html.zzy-cmp-on body{padding-right:var(--zzy-cmp-w)}",
    "html.zzy-cmp-on [data-zzy-fixed]{left:calc(50% - var(--zzy-cmp-w) / 2) !important}",
    "html.zzy-studio-on body{padding-right:var(--zzy-cmp-w)}",
    "html.zzy-studio-on [data-zzy-fixed]{left:calc(50% - var(--zzy-cmp-w) / 2) !important}",
    ".zzy-toast{position:fixed;left:50%;bottom:96px;transform:translate(-50%,12px);max-width:min(86vw,340px);padding:10px 18px;",
    "border-radius:var(--radius-full);background:var(--color-primary);color:var(--text-inverse);box-shadow:var(--shadow-pop);",
    "font:500 13px/18px var(--font-body);text-align:center;opacity:0;pointer-events:none;z-index:2147483600;",
    "transition:opacity var(--ease-fast),transform var(--ease-enter)}",
    ".zzy-toast[data-show]{opacity:1;transform:translate(-50%,0)}",
    ".zzy-bar{position:fixed;top:0;left:0;right:0;height:var(--zzy-bar-h);z-index:2147483000;display:flex;align-items:center;gap:8px;",
    "padding:0 14px;background:var(--surface-card);color:var(--text-primary);border-bottom:1px solid var(--border-bar);box-shadow:var(--shadow-sm);",
    "font:500 13px/1 var(--font-body);box-sizing:border-box}",
    ".zzy-bar *{box-sizing:border-box}",
    ".zzy-ic{font-family:'Material Symbols Outlined';font-weight:normal;font-style:normal;font-size:17px;line-height:1;",
    "display:inline-flex;align-items:center;justify-content:center;width:1em;height:1em;overflow:hidden;white-space:nowrap;",
    "font-feature-settings:'liga';-webkit-font-feature-settings:'liga';user-select:none}",
    ".zzy-btn{height:32px;padding:0 12px;border-radius:var(--radius-full);background:var(--surface-card);color:var(--text-primary);",
    "border:1px solid var(--border-outline);display:inline-flex;align-items:center;gap:5px;white-space:nowrap;flex:none;",
    "font:600 12px/1 var(--font-body);font-variant-numeric:tabular-nums;cursor:pointer;text-decoration:none;",
    "transition:background var(--ease-fast),border-color var(--ease-fast),color var(--ease-fast),transform var(--ease-fast)}",
    ".zzy-btn:hover:not([disabled]){background:var(--surface-tinted);border-color:var(--color-primary);color:var(--color-primary)}",
    ".zzy-btn:active:not([disabled]){transform:scale(.97)}",
    ".zzy-btn.zzy-home{background:var(--surface-tinted);border-color:var(--color-primary);color:var(--color-primary)}",
    ".zzy-btn.zzy-home:hover{background:var(--color-primary);color:var(--text-inverse)}",
    ".zzy-btn[aria-pressed=true]{background:var(--color-primary);color:var(--text-inverse);border-color:var(--color-primary)}",
    ".zzy-btn[disabled]{opacity:.45;cursor:not-allowed;color:var(--text-secondary)}",
    ".zzy-btn.zzy-has-edit{border-color:var(--color-accent)}",
    ".zzy-btn.zzy-has-edit::after{content:'';width:6px;height:6px;border-radius:var(--radius-full);background:var(--color-accent);display:inline-block}",
    ".zzy-btn:focus-visible{outline:2px solid var(--color-accent);outline-offset:2px}",
    ".zzy-title{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:8px;overflow:hidden;white-space:nowrap}",
    ".zzy-no{flex:none;padding:4px 8px;border-radius:var(--radius-xs);background:var(--surface-tinted);border:1px solid var(--color-primary);",
    "color:var(--color-primary);font:700 12px/1 var(--font-mono);font-variant-numeric:tabular-nums}",
    ".zzy-name{overflow:hidden;text-overflow:ellipsis;font:600 13px/1.3 var(--font-body);color:var(--text-primary)}",
    ".zzy-fam{flex:none;padding:4px 10px;border-radius:var(--radius-full);background:var(--surface-gold-soft);color:var(--text-on-gold-soft);",
    "border:1px solid color-mix(in srgb,var(--color-accent) 45%,transparent);font:600 11px/1 var(--font-mono);font-variant-numeric:tabular-nums}",
    ".zzy-sep{color:var(--text-secondary);flex:none}",
    ".zzy-cmp{position:fixed;top:var(--zzy-bar-h);right:0;bottom:0;width:var(--zzy-cmp-w);z-index:2147482990;display:flex;flex-direction:column;",
    "background:var(--surface-card);border-left:1px solid var(--border-card);box-shadow:var(--shadow-pop);",
    "transform:translateX(105%);transition:transform var(--ease-enter);visibility:hidden}",
    ".zzy-cmp[data-open=true]{transform:none;visibility:visible}",
    ".zzy-cmp-h{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--border-bar);",
    "background:var(--surface-card);color:var(--text-primary);font:600 13px/18px var(--font-body);font-variant-numeric:tabular-nums}",
    ".zzy-cmp-h b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--text-primary)}",
    ".zzy-cmp-h button{height:28px;padding:0 12px;border-radius:var(--radius-full);border:1px solid var(--color-primary);",
    "background:var(--surface-tinted);color:var(--color-primary);display:inline-flex;align-items:center;gap:4px;",
    "font:600 12px/1 var(--font-body);cursor:pointer;transition:background var(--ease-fast),color var(--ease-fast)}",
    ".zzy-cmp-h button:hover{background:var(--color-primary);color:var(--text-inverse)}",
    ".zzy-cmp-b{flex:1;overflow:auto;padding:12px;background:var(--bg-secondary);display:flex;flex-direction:column;gap:12px}",
    ".zzy-cmp-b figure{margin:0;background:var(--surface-card);border:1px solid var(--border-card);border-radius:var(--radius-md);",
    "overflow:auto;box-shadow:var(--shadow-xs)}",
    ".zzy-cmp-b figcaption{position:sticky;left:0;padding:7px 12px;font:600 12px/16px var(--font-mono);font-variant-numeric:tabular-nums;",
    "color:var(--text-on-gold-soft);background:var(--surface-gold-soft);border-bottom:1px solid var(--border-bar)}",
    ".zzy-cmp-b img{display:block;width:100%;height:auto}",
    ".zzy-cmp[data-fit=orig] .zzy-cmp-b img{width:auto;max-width:none}",
    ".zzy-cmp-empty{padding:24px;text-align:center;color:var(--text-secondary);font:500 13px/20px var(--font-body)}",
    "@keyframes zzy-blink{0%,100%{outline-color:var(--color-accent);box-shadow:0 0 0 0 color-mix(in srgb,var(--color-accent) 45%,transparent)}",
    "50%{outline-color:color-mix(in srgb,var(--color-accent) 25%,transparent);box-shadow:0 0 0 6px color-mix(in srgb,var(--color-accent) 0%,transparent)}}",
    ".zzy-hot{outline:2px dashed var(--color-accent) !important;outline-offset:2px !important;animation:zzy-blink 1.1s ease-in-out infinite}",
    "@media (max-width:1100px){.zzy-fam,.zzy-sep.s2{display:none}}",
    "@media (max-width:900px){html.zzy-cmp-on body{padding-right:0}html.zzy-cmp-on [data-zzy-fixed]{left:50% !important}",
    ":root{--zzy-cmp-w:100vw}.zzy-bar{gap:6px;padding:0 8px}.zzy-btn{padding:0 8px;height:30px}.zzy-btn .zzy-lb{display:none}.zzy-name,.zzy-sep{display:none}}"
  ].join("");

  function injectStyle() {
    if (DOC.getElementById("zzy-engine-style")) { return; }
    var st = DOC.createElement("style");
    st.id = "zzy-engine-style";
    st.textContent = CSS;
    (DOC.head || DOC.documentElement).appendChild(st);
  }

  /* ------------------------------------------------------------------ Play 悬浮导航栏 */
  var bar = null, cmpPanel = null, cmpOpen = false, hotOn = false;
  var btnCmp = null, btnHot = null, btnPrev = null, btnNext = null, btnEdit = null, btnDl = null;
  var studioLoading = false, studioCbs = [];

  function pickPageStyle() {
    var styles = DOC.head ? DOC.head.querySelectorAll("style") : [];
    for (var i = 0; i < styles.length; i++) {
      if (styles[i].id !== "zzy-engine-style" && styles[i].id !== "zzy-studio-style") { return styles[i]; }
    }
    return null;
  }

  function applySavedStudioEarly() {
    if (!IS_TOP || /[?&](?:noplay|raw)=1/.test(location.search)) { return; }
    var sh = DOC.querySelector(".phone-shell"), st = pickPageStyle();
    window.__ZZY_ORIG_SNAP__ = {
      shellHtml: sh ? sh.innerHTML : "",
      pageStyle: st ? st.textContent : ""
    };
    try {
      var rawTheme = window.localStorage.getItem("zzy.studio.theme.v1");
      if (rawTheme) {
        var tm = JSON.parse(rawTheme);
        if (tm && typeof tm === "object") {
          for (var vk in tm) {
            if (Object.prototype.hasOwnProperty.call(tm, vk) && tm[vk]) {
              DOC.documentElement.style.setProperty(vk, tm[vk]);
            }
          }
        }
      }
      var pid = curId();
      if (pid) {
        var rawPage = window.localStorage.getItem("zzy.studio.page." + pid);
        if (rawPage) {
          var pm = JSON.parse(rawPage);
          if (pm && sh && pm.shellHtml != null) { sh.innerHTML = pm.shellHtml; }
          if (pm && pm.pageStyle != null) {
            if (!st) { st = DOC.createElement("style"); DOC.head.appendChild(st); }
            st.textContent = pm.pageStyle;
          }
        }
      }
    } catch (e) { /* 静默降级 */ }
  }

  function loadStudio(cb) {
    if (window.ZZY_STUDIO && window.ZZY_STUDIO.enabled !== false) {
      if (cb) { cb(window.ZZY_STUDIO); }
      return;
    }
    if (cb) { studioCbs.push(cb); }
    if (studioLoading) { return; }
    studioLoading = true;
    var sc = DOC.createElement("script");
    sc.src = ROOT_URL + "studio-editor.js";
    sc.onload = function () {
      studioLoading = false;
      var q = studioCbs.splice(0, studioCbs.length);
      for (var i = 0; i < q.length; i++) {
        if (window.ZZY_STUDIO) { q[i](window.ZZY_STUDIO); }
      }
    };
    sc.onerror = function () {
      studioLoading = false;
      studioCbs.length = 0;
      toast("在线编辑工作台加载失败，请重试");
    };
    (DOC.body || DOC.head || DOC.documentElement).appendChild(sc);
  }

  function el(tag, cls, html) {
    var n = DOC.createElement(tag);
    if (cls) { n.className = cls; }
    if (html != null) { n.innerHTML = html; }
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function neighbor(step) {
    var n = parseInt(curId(), 10) + step;
    return (n >= 1 && n <= TOTAL_PAGES) ? pad3(n) : "";
  }
  function turn(step) {
    var id = neighbor(step);
    if (id) { go(pageUrl(id)); }
  }

  function buildBar() {
    var pid = curId(), meta = PAGE_META[pid] || {};
    bar = el("div", "zzy-bar zzy-ui");
    bar.setAttribute("role", "toolbar");
    bar.setAttribute("aria-label", "Play 模式导航");

    var home = el("a", "zzy-btn zzy-home", '<span class="zzy-ic" aria-hidden="true">grid_view</span><span class="zzy-lb">' + TOTAL_PAGES + "页总览</span>");
    home.href = ROOT_URL + "index.html";
    home.title = "回到 " + TOTAL_PAGES + " 页模块画布总览";
    home.addEventListener("click", function () { clearStack(); });

    var title = el("div", "zzy-title");
    title.innerHTML = '<span class="zzy-no">' + esc(pid || "---") + "</span>" +
      '<span class="zzy-sep" aria-hidden="true">·</span><span class="zzy-name" title="' + esc(meta.t || "") + '">' + esc(meta.t || "未登记页面") + "</span>" +
      '<span class="zzy-sep s2" aria-hidden="true">·</span><span class="zzy-fam">' + esc(meta.m || (DOC.body && DOC.body.getAttribute("data-family")) || "master") + "</span>";

    btnPrev = el("button", "zzy-btn", '<span class="zzy-ic" aria-hidden="true">chevron_left</span><span class="zzy-lb">上一页</span>');
    btnNext = el("button", "zzy-btn", '<span class="zzy-lb">下一页</span><span class="zzy-ic" aria-hidden="true">chevron_right</span>');
    btnPrev.type = btnNext.type = "button";
    btnPrev.title = "上一页（键盘 ←）"; btnNext.title = "下一页（键盘 →）";
    btnPrev.disabled = !neighbor(-1); btnNext.disabled = !neighbor(1);
    btnPrev.addEventListener("click", function () { turn(-1); });
    btnNext.addEventListener("click", function () { turn(1); });

    btnCmp = el("button", "zzy-btn", '<span class="zzy-ic" aria-hidden="true">compare</span><span class="zzy-lb">原图对照</span>');
    btnCmp.type = "button"; btnCmp.setAttribute("aria-pressed", "false");
    btnCmp.title = "并排显示本页全部原图（快捷键 C）";
    btnCmp.addEventListener("click", function () { setCompare(!cmpOpen); });

    btnHot = el("button", "zzy-btn", '<span class="zzy-ic" aria-hidden="true">auto_awesome</span><span class="zzy-lb">热区高亮</span>');
    btnHot.type = "button"; btnHot.setAttribute("aria-pressed", "false");
    btnHot.title = "高亮全部可点击交互点（快捷键 H）";
    btnHot.addEventListener("click", function () { setHot(!hotOn); });

    btnEdit = el("button", "zzy-btn", '<span class="zzy-ic" aria-hidden="true">edit</span><span class="zzy-lb">在线编辑</span>');
    btnEdit.type = "button"; btnEdit.setAttribute("aria-pressed", "false");
    btnEdit.title = "打开在线点改/主题/源码工作台（快捷键 E）";
    try { if (window.localStorage.getItem("zzy.studio.page." + pid)) { btnEdit.classList.add("zzy-has-edit"); } } catch (e) {}
    btnEdit.addEventListener("click", function () {
      if (cmpOpen) { setCompare(false); }
      loadStudio(function (st) { st.toggleEditor(); });
    });

    btnDl = el("button", "zzy-btn", '<span class="zzy-ic" aria-hidden="true">download</span><span class="zzy-lb">下载</span>');
    btnDl.type = "button";
    btnDl.title = "下载当前页 HTML、已修改打包 ZIP 或全套源码（快捷键 D）";
    btnDl.addEventListener("click", function () {
      loadStudio(function (st) { st.openDownload(); });
    });

    bar.appendChild(home); bar.appendChild(title);
    bar.appendChild(btnPrev); bar.appendChild(btnNext); bar.appendChild(btnCmp); bar.appendChild(btnHot);
    bar.appendChild(btnEdit); bar.appendChild(btnDl);
    DOC.body.appendChild(bar);
    if (window.ZZY) { window.ZZY.btnEdit = btnEdit; }
  }

  /* 原图对照侧栏 */
  function buildCompare() {
    var pid = curId(), meta = PAGE_META[pid] || {}, list = meta.o || [];
    cmpPanel = el("aside", "zzy-cmp zzy-ui");
    cmpPanel.setAttribute("aria-label", "原图对照侧栏");
    cmpPanel.setAttribute("data-fit", ss("get", CMP_FIT_KEY) === "orig" ? "orig" : "fit");
    var head = el("div", "zzy-cmp-h");
    head.innerHTML = "<b>原图对照 · " + esc(pid) + " · 共 " + list.length + " 张</b>";
    var fit = el("button"); fit.type = "button";
    function fitLabel() { fit.textContent = cmpPanel.getAttribute("data-fit") === "orig" ? "适应宽度" : "1:1 原始尺寸"; }
    fitLabel();
    fit.addEventListener("click", function () {
      var v = cmpPanel.getAttribute("data-fit") === "orig" ? "fit" : "orig";
      cmpPanel.setAttribute("data-fit", v); ss("set", CMP_FIT_KEY, v); fitLabel();
    });
    var close = el("button", "", '<span class="zzy-ic" aria-hidden="true" style="font-size:15px">close</span><span>收起</span>');
    close.type = "button";
    close.addEventListener("click", function () { setCompare(false); });
    head.appendChild(fit); head.appendChild(close);
    var body = el("div", "zzy-cmp-b");
    if (!list.length) {
      body.appendChild(el("div", "zzy-cmp-empty", "本页未登记原图（_readonly_originals）"));
    }
    for (var i = 0; i < list.length; i++) {
      var f = el("figure"), m = /_(p\d+(?:_[a-z]+)?)\.[a-z]+$/i.exec(list[i]);
      f.innerHTML = "<figcaption>" + esc(m ? m[1] : "p" + (i + 1)) + " · " + esc(list[i]) + "</figcaption>";
      var img = el("img");
      img.loading = "lazy"; img.alt = "原图 " + list[i];
      img.src = ROOT_URL + "_readonly_originals/" + encodeURIComponent(list[i]);
      f.appendChild(img); body.appendChild(f);
    }
    cmpPanel.appendChild(head); cmpPanel.appendChild(body);
    DOC.body.appendChild(cmpPanel);
  }
  function markFixed() {
    var all = DOC.body.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var n = all[i];
      if (n.closest(".zzy-ui")) { continue; }
      var cs = window.getComputedStyle(n);
      if (cs.position === "fixed" && cs.transform !== "none") { n.setAttribute("data-zzy-fixed", ""); }
    }
  }
  function setCompare(on) {
    if (!IS_TOP || !bar) { return; }
    if (on && window.ZZY_STUDIO && typeof window.ZZY_STUDIO.isOpen === "function" && window.ZZY_STUDIO.isOpen()) {
      window.ZZY_STUDIO.toggleEditor(false);
    }
    if (on && !cmpPanel) { buildCompare(); }
    cmpOpen = !!on;
    if (on) { markFixed(); }
    DOC.documentElement.classList.toggle("zzy-cmp-on", cmpOpen);
    if (cmpPanel) {
      /* 下一帧再切换，保证首次打开也有滑入动画 */
      requestAnimationFrame(function () { cmpPanel.setAttribute("data-open", cmpOpen ? "true" : "false"); });
    }
    btnCmp.setAttribute("aria-pressed", cmpOpen ? "true" : "false");
    ss("set", CMP_KEY, cmpOpen ? "1" : "0");
  }

  /* 热区高亮 */
  var HOT_SEL = "a[href], [data-href], [data-back], [data-close], [data-open], [data-tab], [data-toggle], [data-radio], " +
    "[data-copy], [data-step], [data-toggle-password], [data-clear-input], button, [role='button'], [class*='btn-']";
  function visible(n) {
    if (n.closest("[hidden], .zzy-ui")) { return false; }
    var r = n.getBoundingClientRect(), cs = window.getComputedStyle(n);
    return r.width > 2 && r.height > 2 && cs.visibility !== "hidden" && cs.display !== "none";
  }
  function clearHot() {
    var hs = DOC.querySelectorAll(".zzy-hot");
    for (var i = 0; i < hs.length; i++) { hs[i].classList.remove("zzy-hot"); }
  }
  function setHot(on) {
    hotOn = !!on;
    clearHot();
    var n = 0;
    if (hotOn) {
      var all = DOC.querySelectorAll(HOT_SEL);
      for (var i = 0; i < all.length; i++) {
        if (visible(all[i])) { all[i].classList.add("zzy-hot"); n++; }
      }
    }
    btnHot.setAttribute("aria-pressed", hotOn ? "true" : "false");
    btnHot.querySelector(".zzy-lb").textContent = hotOn ? "热区 " + n + " 处" : "热区高亮";
    if (hotOn) { toast("已高亮 " + n + " 个可交互热区", 1400); }
  }

  /* 键盘：←/→ 翻页，C 原图对照，H 热区 */
  function initKeys() {
    DOC.addEventListener("keydown", function (e) {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || typing(e)) { return; }
      var k = e.key;
      if (k === "ArrowLeft") { e.preventDefault(); turn(-1); }
      else if (k === "ArrowRight") { e.preventDefault(); turn(1); }
      else if (k === "c" || k === "C") { setCompare(!cmpOpen); }
      else if (k === "h" || k === "H") { setHot(!hotOn); }
      else if (k === "e" || k === "E") { if (btnEdit) { btnEdit.click(); } }
      else if (k === "d" || k === "D") { if (btnDl) { btnDl.click(); } }
    });
  }

  /* ------------------------------------------------------------------ 路由预取（悬停/邻页零延迟切换） */
  var prefetchedMap = {};
  var prefetchTotal = 0;
  function prefetchUrl(url) {
    if (!url || !DOC.head || prefetchedMap[url] || prefetchTotal >= 32) { return; }
    var clean = String(url).split("#")[0].split("?")[0];
    if (!/frame_\d{3}\.html$/.test(clean)) { return; }
    prefetchedMap[url] = 1;
    prefetchTotal++;
    var lk = DOC.createElement("link");
    lk.rel = "prefetch";
    lk.href = clean;
    DOC.head.appendChild(lk);
  }
  function scheduleIdle(fn) {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(fn, { timeout: 400 });
    } else {
      setTimeout(fn, 80);
    }
  }
  function initPrefetch() {
    var onHint = function (e) {
      var el = e.target && e.target.closest && e.target.closest("a[href], [data-href]");
      if (!el) { return; }
      var raw = el.getAttribute("href") || el.getAttribute("data-href");
      if (!raw) { return; }
      var m = /frame_(\d{3})\.html/.exec(raw);
      if (m) { prefetchUrl(pageUrl(m[1])); }
    };
    DOC.addEventListener("pointerenter", onHint, true);
    DOC.addEventListener("touchstart", onHint, { passive: true, capture: true });
    scheduleIdle(function () {
      var prev = neighbor(-1), next = neighbor(1);
      if (prev) { prefetchUrl(pageUrl(prev)); }
      if (next) { prefetchUrl(pageUrl(next)); }
    });
  }

  function initPlay() {
    if (!IS_TOP || !DOC.body) { return; }
    if (/[?&]noplay=1/.test(location.search)) { return; }
    injectStyle();
    DOC.documentElement.classList.add("zzy-play");
    buildBar();
    initKeys();
    initPrefetch();
    if (ss("get", CMP_KEY) === "1") { setCompare(true); }
  }

  /* ------------------------------------------------------------------ 启动 */
  function boot() {
    injectStyle();
    initStack();
    applySavedStudioEarly();
    initTabs();
    initPlay();
    DOC.documentElement.setAttribute("data-zzy", "ready");
  }
  if (DOC.readyState === "loading") { DOC.addEventListener("DOMContentLoaded", boot); } else { boot(); }

  /* 对外调试 / 测试接口 */
  window.ZZY = {
    version: "2.0",
    ROOT_URL: ROOT_URL,
    PAGE_META: PAGE_META,
    SEMANTIC_ROUTES: SEMANTIC_ROUTES,
    curId: curId,
    markFixed: markFixed,
    setCompare: setCompare, setHot: setHot,
    go: go, back: goBack, toast: toast, stack: readStack,
    resolve: resolveSemantic,
    btnEdit: btnEdit,
    origSnap: function () { return window.__ZZY_ORIG_SNAP__; }
  };
})();
