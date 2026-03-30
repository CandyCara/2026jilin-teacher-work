<!DOCTYPE html>
<html lang="zh-CN">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
  <title>吉林师范大学 | 师资赋能星光之路</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Microsoft YaHei', 'PingFang SC', sans-serif;
      background: linear-gradient(180deg, #0a1a3a 0%, #0c2a4a 100%);
      min-height: 100vh;
      padding: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .container {
      max-width: 550px;
      width: 100%;
      background: rgba(255, 255, 255, 0.96);
      border-radius: 48px;
      padding: 28px 20px 36px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
    }

    .university {
      text-align: center;
      margin-bottom: 8px;
    }

    .university h1 {
      font-size: 20px;
      color: #1e3a8a;
    }

    .university h1:first-child {
      font-size: 18px;
      margin-bottom: 4px;
    }

    .workshop-title {
      text-align: center;
      background: linear-gradient(135deg, #1e3a8a, #2b4c9e);
      color: white;
      padding: 12px;
      border-radius: 30px;
      margin: 12px 0 20px;
      font-size: 13px;
      font-weight: 500;
      line-height: 1.4;
    }

    /* 路线区域 */
    .journey {
      margin: 20px 0 25px;
      position: relative;
    }

    .path-line {
      position: absolute;
      top: 40px;
      left: 10%;
      width: 80%;
      height: 4px;
      background: #cbd5e1;
      border-radius: 4px;
      z-index: 1;
    }

    .path-line::before {
      content: '';
      position: absolute;
      width: var(--flow-width, 0%);
      height: 100%;
      background: linear-gradient(90deg, #f5b042, #ffdd88);
      border-radius: 4px;
      transition: width 0.5s ease;
      box-shadow: 0 0 8px #f5b042;
    }

    .stars-grid {
      display: flex;
      justify-content: space-between;
      position: relative;
      z-index: 2;
      gap: 6px;
    }

    .star-node {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 60px;
      cursor: pointer;
      transition: transform 0.2s;
    }

    .star-node:hover {
      transform: translateY(-3px);
    }

    .star-icon {
      width: 52px;
      height: 52px;
      background: #4a5b7a;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .star-icon svg {
      width: 32px;
      height: 32px;
      fill: #8a9bb5;
    }

    .star-node.lit .star-icon {
      background: radial-gradient(circle at 30% 30%, #ffd966, #f5b042);
      box-shadow: 0 0 18px #ffaa33;
      animation: starPop 0.5s cubic-bezier(0.34, 1.3, 0.64, 1);
    }

    .star-node.lit .star-icon svg {
      fill: #ffec80;
    }

    @keyframes starPop {
      0% {
        transform: scale(0.3);
        opacity: 0;
      }

      50% {
        transform: scale(1.2);
      }

      100% {
        transform: scale(1);
        opacity: 1;
      }
    }

    .star-label {
      margin-top: 8px;
      font-size: 10px;
      font-weight: 500;
      color: #8a99ae;
    }

    .star-node.lit .star-label {
      color: #f5b042;
      font-weight: 600;
    }

    /* 进度条 */
    .progress-section {
      background: #eef2f8;
      border-radius: 40px;
      padding: 12px;
      text-align: center;
      margin: 15px 0 20px;
    }

    .progress-text {
      font-size: 14px;
      font-weight: 600;
      color: #1e3a8a;
    }

    .progress-count {
      font-size: 26px;
      font-weight: 800;
      color: #f5b042;
      margin: 0 4px;
    }

    /* 弹窗 */
    .modal {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      z-index: 1000;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }

    .modal-content {
      background: white;
      max-width: 500px;
      width: 100%;
      border-radius: 32px;
      padding: 28px 24px;
      max-height: 80vh;
      overflow-y: auto;
      position: relative;
    }

    .modal-close {
      position: absolute;
      top: 16px;
      right: 20px;
      font-size: 28px;
      cursor: pointer;
      color: #999;
    }

    .modal-title {
      font-size: 20px;
      font-weight: 700;
      color: #1e3a8a;
      margin-bottom: 16px;
      border-left: 4px solid #f5b042;
      padding-left: 12px;
    }

    .modal-body p {
      margin-bottom: 12px;
      line-height: 1.6;
      color: #2c3e66;
    }

    .footer-note {
      text-align: center;
      font-size: 10px;
      color: #8a99ae;
      margin-top: 20px;
      padding-top: 12px;
      border-top: 1px solid #e9ecef;
    }

    @media (max-width: 480px) {
      .star-icon {
        width: 45px;
        height: 45px;
      }

      .star-icon svg {
        width: 28px;
        height: 28px;
      }

      .star-label {
        font-size: 9px;
      }

      .stars-grid {
        gap: 4px;
      }
    }
  </style>
</head>

<body>
  <div class="container">
    <div class="university">
      <h1>吉林师范大学</h1>
      <h1></h1>
    </div>
    <div class="workshop-title">
      青心护航 聚力成长<br>
      “吉星”工作室师资教学赋能系列工作坊</div>

    <div class="journey">
      <div class="path-line"></div>
      <div class="stars-grid" id="starsGrid"></div>
    </div>

    <div class="progress-section">
      <div class="progress-text">✨ 星光之路 · 赋能之旅 ✨</div>
      <div>已点亮 <span class="progress-count" id="litCount">0</span> / 8 颗赋能之星</div>
    </div>

    <div class="footer-note">
      <p>吉林师范大学学生就业工作处 · “吉星”工作室</p>
      <p>⭐ 点击已点亮的星星，查看工作坊详情 ⭐</p>
      <p>🎯 完成一期后，点击下一颗星星即可解锁点亮 🎯</p>
    </div>
  </div>

  <div id="detailModal" class="modal">
    <div class="modal-content">
      <span class="modal-close" onclick="closeModal()">&times;</span>
      <div class="modal-title" id="modalTitle"></div>
      <div class="modal-body" id="modalBody"></div>
    </div>
  </div>

  <script>
    // 工作坊详情数据（完整8期）
    const workshopDetails = {
      1: {
        title: "第1期 · 教学认知赋能",
        content: "<p><strong>活动主题：</strong>从“抬头率”到“参与度”——教师教学能力进阶的路径探索</p><p><strong>主讲嘉宾：</strong>陆国志 教授（学校本科教育教学督导组组长）</p><p><strong>活动时间：</strong>2026年3月31日（星期二）14:00</p><p><strong>活动地点：</strong>学生就业工作处多功能厅（双创中心4楼416室）</p><p><strong>参加人员：</strong>《大学生职业发展与就业指导》课程授课教师、“吉星”工作室成员</p>"
      },
      2: {
        title: "第2期 · 课堂设计赋能",
        content: "<p><strong>活动主题：</strong>让课堂“活”起来——互动式教学设计工作坊</p><p><strong>主讲嘉宾：</strong>张丽华 教授（省级教学名师）</p><p><strong>活动时间：</strong>2026年4月7日（星期二）14:00</p><p><strong>活动地点：</strong>学生就业工作处多功能厅</p>"
      },
      3: {
        title: "第3期 · 学生调动赋能",
        content: "<p><strong>活动主题：</strong>点燃学生内驱力——课堂互动技巧实战</p><p><strong>主讲嘉宾：</strong>王明伟 副教授（青年教学标兵）</p><p><strong>活动时间：</strong>2026年4月14日（星期二）14:00</p>"
      },
      4: {
        title: "第4期 · 抬头率提升赋能",
        content: "<p><strong>活动主题：</strong>告别低头族——提升课堂吸引力的策略</p><p><strong>主讲嘉宾：</strong>李红梅 教授（校教学督导）</p><p><strong>活动时间：</strong>2026年4月21日（星期二）14:00</p>"
      },
      5: {
        title: "第5期 · 参与度进阶赋能",
        content: "<p><strong>活动主题：</strong>从被动到主动——深度参与式教学探索</p><p><strong>主讲嘉宾：</strong>陈志远 教授（课程与教学论专家）</p><p><strong>活动时间：</strong>2026年4月28日（星期二）14:00</p>"
      },
      6: {
        title: "第6期 · 教学赋能",
        content: "<p><strong>活动主题：</strong>教学创新与反思——教师成长路径</p><p><strong>主讲嘉宾：</strong>赵秀梅 教授（省级教学成果奖获得者）</p><p><strong>活动时间：</strong>2026年5月7日（星期二）14:00</p>"
      },
      7: {
        title: "第7期 · 成果转化赋能",
        content: "<p><strong>活动主题：</strong>教学成果凝练与推广</p><p><strong>主讲嘉宾：</strong>孙建国 教授（科研处处长）</p><p><strong>活动时间：</strong>2026年5月14日（星期二）14:00</p>"
      },
      8: {
        title: "第8期 · 圆满结业",
        content: "<p><strong>活动主题：</strong>赋能总结与成果展示</p><p><strong>活动时间：</strong>2026年5月21日（星期二）14:00</p><p><strong>特别环节：</strong>优秀学员分享、教学成果展、赋能之星颁奖</p>"
      }
    };
    let currentLit = 1; // 初始点亮第1颗
    const total = 8;
    // 生成星星
    const starsGrid = document.getElementById('starsGrid');

    function generateStars() {
      starsGrid.innerHTML = '';
      for (let i = 1; i <= total; i++) {
        const star = document.createElement('div');
        star.className = `star-node ${i <= currentLit ? 'lit' : ''}`;
        star.setAttribute('data-idx', i);
        star.onclick = (function(idx) {
          return function() {
            handleStarClick(idx);
          };
        })(i);
        star.innerHTML = `
                <div class="star-icon">
                    <svg viewBox="0 0 24 24"><polygon points="12 2 15 9 22 9 16 14 19 22 12 17 5 22 8 14 2 9 9 9 12 2" fill="currentColor"/></svg>
                </div>
                <span class="star-label">第${i}期</span>
            `;
        starsGrid.appendChild(star);
      }
    }
    // 更新点亮状态和路线
    function updateUI() {
      const stars = document.querySelectorAll('.star-node');
      stars.forEach((star, idx) => {
        const num = idx + 1;
        if (num <= currentLit) star.classList.add('lit');
        else star.classList.remove('lit');
      });
      document.getElementById('litCount').innerText = currentLit;
      const percent = (currentLit / total) * 100;
      document.querySelector('.path-line').style.setProperty('--flow-width', percent + '%');
    }
    // 点击星星逻辑
    function handleStarClick(starIdx) {
      if (starIdx <= currentLit) {
        // 已点亮 -> 查看详情
        const d = workshopDetails[starIdx];
        if (d) {
          document.getElementById('modalTitle').innerHTML = d.title;
          document.getElementById('modalBody').innerHTML = d.content;
          document.getElementById('detailModal').style.display = 'flex';
        }
      } else if (starIdx === currentLit + 1) {
        // 下一颗未点亮的星星 -> 解锁点亮
        currentLit++;
        updateUI();
        // 给新点亮的星星加动画强调
        const newStar = document.querySelector(`.star-node[data-idx="${currentLit}"]`);
        if (newStar) {
          const icon = newStar.querySelector('.star-icon');
          icon.style.animation = 'none';
          icon.offsetHeight;
          icon.style.animation = 'starPop 0.5s cubic-bezier(0.34, 1.3, 0.64, 1)';
        }
      } else {
        alert(`✨ 请先完成第${starIdx-1}期活动，再解锁第${starIdx}期 ✨`);
      }
    }

    function closeModal() {
      document.getElementById('detailModal').style.display = 'none';
    }
    document.getElementById('detailModal').onclick = function(e) {
      if (e.target === this) closeModal();
    };
    // 初始化
    generateStars();
    updateUI();
    // 让第一颗星弹出动画强调
    setTimeout(() => {
      const firstStar = document.querySelector('.star-node[data-idx="1"] .star-icon');
      if (firstStar) {
        firstStar.style.animation = 'starPop 0.5s cubic-bezier(0.34, 1.3, 0.64, 1)';
      }
    }, 200);
  </script>
</body>

</html>