"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // 平滑滚动
    const handleAnchorClick = (e: Event) => {
      e.preventDefault();
      const target = e.currentTarget as HTMLAnchorElement;
      const targetId = target.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetElement = document.querySelector(targetId) as HTMLElement;
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 130,
          behavior: 'smooth'
        });
      }
    };

    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
      anchor.addEventListener('click', handleAnchorClick);
    });

    // 导航栏滚动效果
    const handleScroll = () => {
      const header = document.querySelector('header') as HTMLElement;
      if (header) {
        if (window.scrollY > 50) {
          header.style.boxShadow = '0 6px 25px rgba(0, 0, 0, 0.4)';
          header.style.padding = '25px 0';
        } else {
          header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
          header.style.padding = '35px 0';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);

    // 初始调用以设置正确的样式
    handleScroll();

    // 清理函数
    return () => {
      anchors.forEach(anchor => {
        anchor.removeEventListener('click', handleAnchorClick);
      });
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {/* 导航栏 */}
      <header>
        <div className="container nav-container">
          <a href="#" className="logo">大模型工程师</a>
          <ul className="nav-links">
            <li><a href="#intro">自我介绍</a></li>
            <li><a href="#projects">项目经历</a></li>
            <li><a href="#contact">联系方式</a></li>
          </ul>
        </div>
      </header>

      <main className="container">
        {/* 自我介绍 */}
        <section id="intro" className="intro-section">
          <div className="intro">
            <div className="intro-text">
              <h1>你好，我是<span className="highlight">大模型开发算法工程师</span></h1>
              <p>我专注于大规模语言模型的研发、优化与应用落地，致力于推动人工智能技术在自然语言处理领域的前沿发展。</p>
              <p>拥有多年深度学习与自然语言处理经验，精通Transformer架构、预训练模型微调、提示工程、模型压缩与部署等关键技术。曾在多家科技公司主导过大模型相关项目，从零到一构建过百亿参数模型的训练 pipeline。</p>
              <p>我的技术栈包括：<span className="highlight">PyTorch、TensorFlow、Hugging Face Transformers、DeepSpeed、vLLM、LangChain</span>等。对分布式训练、模型量化、推理加速有深入理解。</p>
              <p>除了技术研发，我也热衷于开源社区贡献，经常在技术博客分享大模型相关实践心得，并参与多个开源项目的维护。</p>
            </div>
            <div className="intro-image">
              <i className="fas fa-robot"></i>
            </div>
          </div>
        </section>

        {/* 项目经历 */}
        <section id="projects" className="projects-section">
          <h2 className="section-title">项目经历</h2>
          <div className="projects-grid">
            {/* 项目1 */}
            <div className="project-card">
              <div className="project-title">
                <i className="fas fa-brain project-icon"></i>
                <h3>千亿参数大语言模型训练平台</h3>
              </div>
              <p>设计并实现了一个支持千亿参数大模型训练的分布式平台，整合了ZeRO优化、梯度检查点、混合精度训练等技术，将训练效率提升40%。平台支持多机多卡自动扩缩容，实现了训练过程的可视化监控与自动容错。</p>
              <div className="tech-tags">
                <span className="tech-tag">PyTorch</span>
                <span className="tech-tag">DeepSpeed</span>
                <span className="tech-tag">Kubernetes</span>
                <span className="tech-tag">NVIDIA A100</span>
              </div>
            </div>

            {/* 项目2 */}
            <div className="project-card">
              <div className="project-title">
                <i className="fas fa-comments project-icon"></i>
                <h3>行业专属对话大模型</h3>
              </div>
              <p>为金融行业客户定制开发了一个基于LLaMA架构的领域大模型，通过领域数据持续预训练、指令微调与人类反馈强化学习(RLHF)，使模型在金融问答、报告生成等任务上达到商用级精度。模型参数量达130亿，推理延迟低于200ms。</p>
              <div className="tech-tags">
                <span className="tech-tag">LLaMA</span>
                <span className="tech-tag">RLHF</span>
                <span className="tech-tag">LoRA</span>
                <span className="tech-tag">vLLM</span>
              </div>
            </div>

            {/* 项目3 */}
            <div className="project-card">
              <div className="project-title">
                <i className="fas fa-mobile-alt project-icon"></i>
                <h3>端侧大模型轻量化部署</h3>
              </div>
              <p>研发了一套大模型端侧部署方案，通过模型量化、知识蒸馏、算子融合等技术，将70亿参数模型压缩至3GB以内，在移动设备上实现实时推理。该项目支持Android/iOS平台，已成功应用于智能助手产品。</p>
              <div className="tech-tags">
                <span className="tech-tag">TensorRT</span>
                <span className="tech-tag">ONNX</span>
                <span className="tech-tag">Core ML</span>
                <span className="tech-tag">模型量化</span>
              </div>
            </div>

            {/* 项目4 */}
            <div className="project-card">
              <div className="project-title">
                <i className="fas fa-chart-line project-icon"></i>
                <h3>大模型评估与基准测试系统</h3>
              </div>
              <p>构建了一个全面的大模型评估体系，涵盖常识推理、代码生成、数学计算、安全对齐等20+维度。系统自动化执行数百项测试，生成可视化评估报告，为模型迭代提供数据支持，已用于内部多个大模型项目的质量保障。</p>
              <div className="tech-tags">
                <span className="tech-tag">Python</span>
                <span className="tech-tag">FastAPI</span>
                <span className="tech-tag">Docker</span>
                <span className="tech-tag">Prometheus</span>
              </div>
            </div>
          </div>
        </section>

        {/* 联系方式 */}
        <section id="contact" className="contact-section">
          <div className="contact">
            <h2 className="section-title">联系方式: 请将此处替换为您真实的联系方式</h2>
            <p>如果您有项目合作、技术交流或招聘需求，欢迎通过以下方式联系我</p>

            <div className="qr-section">
              {/* 微信二维码 */}
              <div className="qr-item">
                <div className="qr-placeholder">
                  <i className="fab fa-weixin"></i>
                </div>
                <div className="qr-label">微信</div>
                <div className="qr-desc">扫描添加好友</div>
              </div>

              {/* 钉钉二维码 */}
              <div className="qr-item">
                <div className="qr-placeholder">
                  <i className="fab fa-alipay"></i>
                </div>
                <div className="qr-label">钉钉</div>
                <div className="qr-desc">工作沟通</div>
              </div>

              {/* GitHub二维码 */}
              <div className="qr-item">
                <div className="qr-placeholder">
                  <i className="fab fa-github"></i>
                </div>
                <div className="qr-label">GitHub</div>
                <div className="qr-desc">开源项目</div>
              </div>
            </div>

            <div className="social-links">
              <a href="mailto:your.email@example.com" className="social-link">
                <i className="fas fa-envelope"></i> 邮箱
              </a>
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-github"></i> GitHub
              </a>
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-linkedin"></i> LinkedIn
              </a>
              <a href="https://twitter.com/yourusername" target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fab fa-twitter"></i> Twitter
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <footer>
        <div className="container">
          <p>© 2026 大模型开发算法工程师个人博客 | Designed with <i className="fas fa-heart" style={{ color: '#64ffda' }}></i> & <i className="fas fa-code" style={{ color: '#64ffda' }}></i></p>
          <p style={{ marginTop: '10px', fontSize: '12px' }}>请将二维码图片和联系方式替换为您自己的信息</p>
        </div>
      </footer>
    </>
  );
}
