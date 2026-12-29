/**
 * Mahiru Wiki Engine - Pure Static Documentation Reader
 * Đọc tài liệu Markdown từ thư mục wiki/ và manifest.json.
 */

class MahiruStaticWiki {
    constructor() {
        this.manifestPath = './manifest.json';
        this.wikiBasePath = './';
        this.categories = [];
        this.allDocuments = [];
        this.activeDocPath = null;
        this.searchQuery = '';
        this.collapsedCategories = new Set();
        this.documentCache = new Map();
        this.fontSizeKey = 'mahiru_wiki_font_size';
        this.fontSize = 16;

        // Fallback manifest synced with wiki/ directory
        this.fallbackManifest = {
            categories: [
                {
                    id: '01-gioi-thieu',
                    name: 'Giới thiệu',
                    items: [
                        { id: '01-gioi-thieu/chao-mung.md', title: 'Chào mừng đến với Mahiru Wiki', path: '01-gioi-thieu/chao-mung.md', readTime: 3 },
                        { id: '01-gioi-thieu/ve-tac-gia.md', title: 'Về tác giả Huỳnh Ngọc Hoàng Tùng', path: '01-gioi-thieu/ve-tac-gia.md', readTime: 2 }
                    ]
                },
                {
                    id: '02-du-an',
                    name: 'Dự án & Phần mềm',
                    items: [
                        { id: '02-du-an/mcw-launcher.md', title: 'MCW Launcher: Rust Edition (v1.4.0)', path: '02-du-an/mcw-launcher.md', readTime: 3 },
                        { id: '02-du-an/mcw-core-architecture.md', title: 'Kiến trúc kỹ thuật MCW Launcher Core', path: '02-du-an/mcw-core-architecture.md', readTime: 2 },
                        { id: '02-du-an/game-terraria.md', title: 'Nhật ký phát triển Game 2D Sandbox (C++)', path: '02-du-an/game-terraria.md', readTime: 2 },
                        { id: '02-du-an/track21.md', title: 'Track21 - Tiện ích xử lý đa luồng âm thanh gameplay', path: '02-du-an/track21.md', readTime: 2 },
                        { id: '02-du-an/beyond-the-horizon.md', title: 'Beyond the Horizon - Máy chủ sự kiện & Plugin PaperMC', path: '02-du-an/beyond-the-horizon.md', readTime: 2 }
                    ]
                },
                {
                    id: '03-lap-trinh-ky-thuat',
                    name: 'Lập trình & Kỹ thuật',
                    items: [
                        { id: '03-lap-trinh-ky-thuat/python-tips.md', title: 'Kinh nghiệm thực chiến với Python', path: '03-lap-trinh-ky-thuat/python-tips.md', readTime: 3 },
                        { id: '03-lap-trinh-ky-thuat/cpp-modern.md', title: 'Các tính năng hiện đại trong C++ (Modern C++)', path: '03-lap-trinh-ky-thuat/cpp-modern.md', readTime: 3 },
                        { id: '03-lap-trinh-ky-thuat/cu-phap-markdown.md', title: 'Showcase đầy đủ cú pháp Markdown hỗ trợ', path: '03-lap-trinh-ky-thuat/cu-phap-markdown.md', readTime: 3 }
                    ]
                },
                {
                    id: '04-minecraft-modding',
                    name: 'Minecraft Modding',
                    items: [
                        { id: '04-minecraft-modding/huong-dan-fabric.md', title: 'Hướng dẫn cơ bản lập trình Mod với Fabric Loader', path: '04-minecraft-modding/huong-dan-fabric.md', readTime: 2 },
                        { id: '04-minecraft-modding/toi-uu-modpack.md', title: 'Tối ưu hóa hiệu năng Minecraft & Cấu hình JVM Flags', path: '04-minecraft-modding/toi-uu-modpack.md', readTime: 2 }
                    ]
                },
                {
                    id: '05-pbl-on-tap',
                    name: 'PBL Ôn tập',
                    items: [
                        { id: '05-pbl-on-tap/cau-hoi-bai-1-khoa-dtvt.md', title: 'PBL 1 - Tổng hợp câu hỏi & đáp án Bài 1 (Khoa ĐTVT)', path: '05-pbl-on-tap/cau-hoi-bai-1-khoa-dtvt.md', readTime: 5 }
                    ]
                }
            ]
        };

        this.init();
    }

    async init() {
        this.loadFontSize();
        this.configureMermaid();
        await this.loadManifest();
        this.bindEvents();
        this.renderFolderTree();

        const initialDoc = this.resolveRequestedDoc();
        if (initialDoc) {
            this.loadDocument(initialDoc, false);
        } else if (this.allDocuments.length > 0) {
            this.loadDocument(this.allDocuments[0].path, false);
        }
    }

    loadFontSize() {
        try {
            const saved = parseInt(localStorage.getItem(this.fontSizeKey), 10);
            if (!Number.isNaN(saved) && saved >= 13 && saved <= 22) {
                this.fontSize = saved;
            }
        } catch (e) {}
        this.applyFontSize();
    }

    applyFontSize() {
        const viewer = document.getElementById('wiki-reader-content');
        if (viewer) {
            viewer.style.fontSize = `${this.fontSize}px`;
        }
    }

    configureMermaid() {
        if (!window.mermaid) return;
        const isLight = document.documentElement.getAttribute('data-color-scheme') === 'light';
        mermaid.initialize({
            startOnLoad: false,
            theme: isLight ? 'neutral' : 'dark',
            securityLevel: 'loose',
            flowchart: {
                useMaxWidth: false
            }
        });
    }

    resolveRequestedDoc() {
        const urlParams = new URLSearchParams(window.location.search);
        const searchDoc = urlParams.get('doc');
        if (searchDoc) return searchDoc;

        const hash = window.location.hash;
        if (hash.includes('?')) {
            const hashQuery = hash.split('?')[1];
            const hashParams = new URLSearchParams(hashQuery);
            const hashDoc = hashParams.get('doc');
            if (hashDoc) return hashDoc;
        }
        if (hash.startsWith('#doc=')) {
            return new URLSearchParams(hash.slice(1)).get('doc');
        }

        return null;
    }

    async loadManifest() {
        let loaded = null;
        try {
            const res = await fetch(this.manifestPath);
            if (res.ok) {
                loaded = await res.json();
            }
        } catch (e) {
            console.warn('Could not load wiki/manifest.json, using fallback:', e);
        }

        if (!loaded || !Array.isArray(loaded.categories)) {
            loaded = this.fallbackManifest;
        }

        this.categories = loaded.categories;
        this.allDocuments = [];

        this.categories.forEach(cat => {
            if (Array.isArray(cat.items)) {
                cat.items.forEach(item => {
                    this.allDocuments.push({
                        ...item,
                        categoryId: cat.id,
                        categoryName: cat.name
                    });
                });
            }
        });

        const badge = document.getElementById('wiki-doc-count');
        if (badge) badge.textContent = `${this.allDocuments.length} tài liệu`;

        const mobileBadge = document.getElementById('mobile-doc-count');
        if (mobileBadge) mobileBadge.textContent = String(this.allDocuments.length);
    }

    renderFolderTree() {
        const container = document.getElementById('wiki-tree-container');
        if (!container) return;

        const query = this.searchQuery.toLowerCase().trim();

        if (this.categories.length === 0) {
            container.innerHTML = '<div class="wiki-empty-search">Chưa có tài liệu nào trong thư mục wiki.</div>';
            return;
        }

        let html = '';

        this.categories.forEach(cat => {
            const items = cat.items || [];
            const filtered = items.filter(item => {
                if (!query) return true;
                return (
                    item.title.toLowerCase().includes(query) ||
                    item.path.toLowerCase().includes(query) ||
                    (item.description || '').toLowerCase().includes(query)
                );
            });

            if (query && filtered.length === 0) return;

            const containsActive = items.some(item => item.path === this.activeDocPath);
            const isCollapsed = query ? false : (this.collapsedCategories.has(cat.id) && !containsActive);
            const chevronClass = isCollapsed ? 'fa-chevron-right' : 'fa-chevron-down';
            const bodyClass = isCollapsed ? 'collapsed' : '';

            html += `
                <div class="wiki-tree-category" data-cat-id="${this.escapeHtml(cat.id)}">
                    <button type="button" class="wiki-cat-header" data-cat-toggle="${this.escapeHtml(cat.id)}" aria-expanded="${!isCollapsed}">
                        <span class="cat-left">
                            <i class="fa-solid ${chevronClass} cat-chevron" aria-hidden="true"></i>
                            <span class="cat-name">${this.escapeHtml(cat.name)}</span>
                        </span>
                        <span class="cat-count">${filtered.length}</span>
                    </button>
                    <div class="wiki-cat-items ${bodyClass}">
                        ${filtered.map(item => {
                            const isActive = item.path === this.activeDocPath ? 'active' : '';
                            return `
                                <button type="button" class="wiki-tree-item ${isActive}" data-doc-path="${this.escapeHtml(item.path)}">
                                    <span class="item-title" title="${this.escapeHtml(item.title)}">${this.escapeHtml(item.title)}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        });

        if (!html && query) {
            container.innerHTML = `
                <div class="wiki-empty-search">
                    Không tìm thấy bài viết cho "${this.escapeHtml(query)}".
                    <small>Thử từ khóa khác hoặc xóa bộ lọc tìm kiếm.</small>
                </div>
            `;
            return;
        }

        container.innerHTML = html;
    }

    async loadDocument(docPath, pushState = true) {
        if (!docPath) return;

        this.closeMobileDrawers();
        this.activeDocPath = docPath;
        this.renderFolderTree();

        const docMeta = this.allDocuments.find(d => d.path === docPath) || {
            title: docPath.split('/').pop().replace(/\.md$/i, ''),
            path: docPath,
            categoryName: 'Tài liệu',
            readTime: 2
        };

        const breadcrumbCat = document.getElementById('wiki-view-crumb-cat');
        const breadcrumbDoc = document.getElementById('wiki-view-crumb-doc');
        const titleElem = document.getElementById('wiki-view-title');
        const metaCategory = document.getElementById('wiki-view-category');
        const metaReadTime = document.getElementById('wiki-view-readtime');
        const metaWords = document.getElementById('wiki-view-words');
        const contentContainer = document.getElementById('wiki-reader-content');

        if (breadcrumbCat) breadcrumbCat.textContent = docMeta.categoryName || 'Wiki';
        if (breadcrumbDoc) breadcrumbDoc.textContent = docMeta.title;
        if (titleElem) titleElem.textContent = docMeta.title;
        if (metaCategory) metaCategory.textContent = docMeta.categoryName || 'Tài liệu';
        if (metaReadTime) metaReadTime.textContent = `${docMeta.readTime || 2} phút đọc`;

        if (contentContainer) {
            contentContainer.innerHTML = '<div class="wiki-loading-state">Đang tải nội dung bài viết…</div>';
        }

        // Clear previous in-doc search
        const inDocInput = document.getElementById('wiki-in-doc-search');
        const matchBadge = document.getElementById('in-doc-match-count');
        if (inDocInput) inDocInput.value = '';
        if (matchBadge) matchBadge.textContent = '';

        let markdownText = '';
        try {
            if (this.documentCache.has(docPath)) {
                markdownText = this.documentCache.get(docPath);
            } else {
                const res = await fetch(`${this.wikiBasePath}${docPath}`);
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                markdownText = await res.text();
                this.documentCache.set(docPath, markdownText);
            }
        } catch (err) {
            if (contentContainer) {
                contentContainer.innerHTML = `
                    <div class="wiki-error-box">
                        <h4>Không thể mở tài liệu</h4>
                        <p>Không tải được tệp ${this.escapeHtml(docPath)} (${this.escapeHtml(err.message)}). Nếu đang mở trực tiếp qua file://, hãy chạy qua máy chủ web cục bộ.</p>
                    </div>
                `;
            }
            this.renderPrevNext(docPath);
            return;
        }

        const { meta, body } = this.parseFrontmatter(markdownText);
        if (meta.title) {
            if (titleElem) titleElem.textContent = meta.title;
            if (breadcrumbDoc) breadcrumbDoc.textContent = meta.title;
        }

        const cleanBody = body.replace(/```[\s\S]*?```/g, '').replace(/[#*`~>-]/g, ' ');
        const wordCount = (cleanBody.match(/\S+/g) || []).length;
        const computedReadTime = Math.max(1, Math.ceil(wordCount / 200));
        if (metaWords) metaWords.textContent = `${wordCount} từ`;
        if (metaReadTime) metaReadTime.textContent = `${computedReadTime} phút đọc`;

        let processedHtml = '';
        let headings = [];

        try {
            const alertEnhancedBody = this.transformGitHubAlerts(body);

            if (window.marked) {
                marked.setOptions({
                    gfm: true,
                    breaks: false,
                    headerIds: false
                });
                processedHtml = marked.parse(alertEnhancedBody);
            } else {
                processedHtml = `<pre>${this.escapeHtml(body)}</pre>`;
            }

            if (window.DOMPurify) {
                processedHtml = DOMPurify.sanitize(processedHtml, {
                    ADD_TAGS: ['iframe'],
                    ADD_ATTR: ['target', 'data-lang', 'id']
                });
            }
        } catch (parseErr) {
            processedHtml = `<pre>${this.escapeHtml(body)}</pre>`;
        }

        if (contentContainer) {
            contentContainer.innerHTML = processedHtml;
            headings = this.processHeadingsInDOM(contentContainer);
            this.enhanceCodeBlocks(contentContainer);
            await this.renderMermaidDiagrams(contentContainer);
            this.renderKaTeXMath(contentContainer);
            this.enhanceInternalLinks(contentContainer, docPath);
        }

        this.renderTableOfContents(headings, document.getElementById('wiki-toc-list'));
        this.renderPrevNext(docPath);
        this.initScrollSpy();

        if (pushState) {
            const newUrl = `?doc=${encodeURIComponent(docPath)}`;
            window.history.pushState({ doc: docPath }, '', newUrl);
        }

        const readerWrapper = document.getElementById('wiki-reader-wrapper');
        if (readerWrapper && window.innerWidth <= 1024) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    parseFrontmatter(raw) {
        const fmRegex = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/;
        const match = raw.match(fmRegex);
        if (!match) return { meta: {}, body: raw };

        const yamlText = match[1];
        const body = raw.slice(match[0].length);
        const meta = {};

        yamlText.split(/\r?\n/).forEach(line => {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith('#')) return;
            const idx = trimmed.indexOf(':');
            if (idx !== -1) {
                const key = trimmed.slice(0, idx).trim();
                const val = trimmed.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
                meta[key] = val;
            }
        });

        return { meta, body };
    }

    processHeadingsInDOM(container) {
        const headings = [];
        const headingCounts = {};
        const elements = container.querySelectorAll('h1, h2, h3, h4');

        elements.forEach((el, index) => {
            const cleanText = el.textContent.replace(/[*_~`]/g, '').trim();
            let slug = cleanText
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '');

            if (!slug) slug = `section-${index + 1}`;

            if (headingCounts[slug]) {
                headingCounts[slug]++;
                slug = `${slug}-${headingCounts[slug]}`;
            } else {
                headingCounts[slug] = 1;
            }

            el.id = slug;
            const level = parseInt(el.tagName.substring(1), 10);
            headings.push({ level, text: cleanText, id: slug });
        });

        return headings;
    }

    transformGitHubAlerts(text) {
        const alertTypes = {
            NOTE: { icon: 'fa-solid fa-circle-info', title: 'Ghi chú', class: 'callout-note' },
            TIP: { icon: 'fa-solid fa-lightbulb', title: 'Mẹo hữu ích', class: 'callout-tip' },
            IMPORTANT: { icon: 'fa-solid fa-circle-exclamation', title: 'Quan trọng', class: 'callout-important' },
            WARNING: { icon: 'fa-solid fa-triangle-exclamation', title: 'Cảnh báo', class: 'callout-warning' },
            CAUTION: { icon: 'fa-solid fa-skull-crossbones', title: 'Lưu ý khẩn cấp', class: 'callout-caution' }
        };

        const regex = /^>\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*\r?\n((?:>[^\r\n]*(?:\r?\n|$))*)/gim;

        return text.replace(regex, (match, type, content) => {
            const upperType = type.toUpperCase();
            const config = alertTypes[upperType] || alertTypes.NOTE;
            const cleanContent = content
                .split(/\r?\n/)
                .map(line => line.replace(/^>\s?/, ''))
                .join('\n')
                .trim();

            // Zero leading spaces so Marked never interprets closing tags as indented code blocks
            return `\n\n<div class="wiki-callout ${config.class}">\n<div class="callout-head"><i class="${config.icon}" aria-hidden="true"></i> <span>${config.title}</span></div>\n<div class="callout-content">\n\n${cleanContent}\n\n</div>\n</div>\n\n`;
        });
    }

    formatLanguageLabel(rawLang) {
        const map = {
            py: 'Python',
            python: 'Python',
            cpp: 'C++',
            c: 'C',
            js: 'JavaScript',
            javascript: 'JavaScript',
            ts: 'TypeScript',
            typescript: 'TypeScript',
            json: 'JSON',
            bash: 'Bash',
            sh: 'Shell',
            powershell: 'PowerShell',
            java: 'Java',
            html: 'HTML',
            css: 'CSS',
            yaml: 'YAML',
            md: 'Markdown',
            mermaid: 'Mermaid',
            code: 'Code'
        };
        const lower = (rawLang || 'code').toLowerCase();
        return map[lower] || lower;
    }

    enhanceCodeBlocks(container) {
        container.querySelectorAll('pre').forEach(pre => {
            const code = pre.querySelector('code');
            if (!code) return;

            let lang = 'code';
            code.classList.forEach(cls => {
                if (cls.startsWith('language-')) {
                    lang = cls.replace('language-', '');
                }
            });

            if (window.hljs && !code.classList.contains('hljs') && lang !== 'mermaid') {
                hljs.highlightElement(code);
            }

            const wrapper = document.createElement('div');
            wrapper.className = 'wiki-code-block';

            const header = document.createElement('div');
            header.className = 'wiki-code-header';
            header.innerHTML = `
                <span class="code-lang-badge">${this.escapeHtml(this.formatLanguageLabel(lang))}</span>
                <button type="button" class="btn-copy-code" title="Sao chép đoạn mã">
                    <i class="fa-regular fa-copy" aria-hidden="true"></i>
                    <span>Sao chép</span>
                </button>
            `;

            const copyBtn = header.querySelector('.btn-copy-code');
            copyBtn.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(code.innerText);
                    copyBtn.classList.add('copied');
                    copyBtn.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> <span>Đã sao chép</span>';
                    setTimeout(() => {
                        copyBtn.classList.remove('copied');
                        copyBtn.innerHTML = '<i class="fa-regular fa-copy" aria-hidden="true"></i> <span>Sao chép</span>';
                    }, 2000);
                } catch (e) {}
            });

            pre.parentNode.insertBefore(wrapper, pre);
            wrapper.appendChild(header);
            wrapper.appendChild(pre);
        });
    }

    async renderMermaidDiagrams(container) {
        if (!window.mermaid) return;

        const blocks = container.querySelectorAll('.wiki-code-block code.language-mermaid, pre code.language-mermaid');
        for (let index = 0; index < blocks.length; index++) {
            const codeBlock = blocks[index];
            const rawDiagram = codeBlock.innerText;
            const parentBlock = codeBlock.closest('.wiki-code-block') || codeBlock.closest('pre');
            const diagramContainer = document.createElement('div');
            diagramContainer.className = 'wiki-mermaid-diagram';
            diagramContainer.dataset.mermaidSource = rawDiagram;
            const uniqueId = `mermaid-chart-${Date.now()}-${index}`;

            try {
                const { svg } = await mermaid.render(uniqueId, rawDiagram);
                diagramContainer.innerHTML = svg;
            } catch (err) {
                diagramContainer.innerHTML = `<div class="wiki-error-box">Không thể vẽ sơ đồ Mermaid: ${this.escapeHtml(err.message)}</div>`;
            }

            if (parentBlock && parentBlock.parentNode) {
                parentBlock.parentNode.replaceChild(diagramContainer, parentBlock);
            }
        }
    }

    async refreshMermaidTheme() {
        const container = document.getElementById('wiki-reader-content');
        if (!container || !window.mermaid) return;

        this.configureMermaid();
        const diagrams = container.querySelectorAll('.wiki-mermaid-diagram[data-mermaid-source]');
        for (let index = 0; index < diagrams.length; index++) {
            const el = diagrams[index];
            const rawDiagram = el.dataset.mermaidSource;
            const uniqueId = `mermaid-theme-${Date.now()}-${index}`;
            try {
                const { svg } = await mermaid.render(uniqueId, rawDiagram);
                el.innerHTML = svg;
            } catch (e) {}
        }
    }

    renderKaTeXMath(container) {
        if (!window.renderMathInElement) return;
        try {
            renderMathInElement(container, {
                delimiters: [
                    { left: '$$', right: '$$', display: true },
                    { left: '$', right: '$', display: false },
                    { left: '\\(', right: '\\)', display: false },
                    { left: '\\[', right: '\\]', display: true }
                ],
                throwOnError: false
            });
        } catch (e) {}
    }

    enhanceInternalLinks(container, currentDocPath) {
        container.querySelectorAll('a[href]').forEach(a => {
            const href = a.getAttribute('href');
            if (!href) return;

            if (href.startsWith('#')) {
                a.addEventListener('click', e => {
                    e.preventDefault();
                    const target = document.getElementById(href.slice(1));
                    if (target) target.scrollIntoView({ behavior: 'smooth' });
                });
                return;
            }

            if (/\.md(#.*)?$/i.test(href)) {
                const [targetPath, hash] = href.split('#');
                const resolved = this.resolveRelativePath(currentDocPath, targetPath);
                const matchingDoc = this.allDocuments.find(
                    d => d.path.toLowerCase() === resolved.toLowerCase() || d.path.endsWith(targetPath)
                );

                if (matchingDoc) {
                    a.title = `Mở bài viết: ${matchingDoc.title}`;
                    a.addEventListener('click', e => {
                        e.preventDefault();
                        this.loadDocument(matchingDoc.path, true).then(() => {
                            if (hash) {
                                const el = document.getElementById(hash);
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }
                        });
                    });
                    return;
                }
            }

            if (/^https?:\/\//i.test(href)) {
                a.setAttribute('target', '_blank');
                a.setAttribute('rel', 'noopener noreferrer');
            }
        });
    }

    resolveRelativePath(basePath, relativePath) {
        const baseParts = basePath.split('/');
        baseParts.pop();
        const relParts = relativePath.split('/');

        for (const part of relParts) {
            if (part === '.' || part === '') continue;
            if (part === '..') baseParts.pop();
            else baseParts.push(part);
        }
        return baseParts.join('/');
    }

    renderTableOfContents(headings, container) {
        if (!container) return;

        if (!headings || headings.length === 0) {
            container.innerHTML = '<div class="toc-empty">Bài viết không có mục phụ.</div>';
            return;
        }

        container.innerHTML = headings
            .map(h => `
                <a href="#${h.id}" class="toc-link toc-level-${h.level}" data-target="${h.id}">
                    ${this.escapeHtml(h.text)}
                </a>
            `)
            .join('');

        container.querySelectorAll('.toc-link').forEach(link => {
            link.addEventListener('click', e => {
                e.preventDefault();
                this.closeMobileDrawers();
                const target = document.getElementById(link.dataset.target);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    renderPrevNext(docPath) {
        const footer = document.getElementById('wiki-prev-next');
        if (!footer) return;

        const idx = this.allDocuments.findIndex(d => d.path === docPath);
        if (idx === -1) {
            footer.innerHTML = '';
            return;
        }

        const prevDoc = idx > 0 ? this.allDocuments[idx - 1] : null;
        const nextDoc = idx < this.allDocuments.length - 1 ? this.allDocuments[idx + 1] : null;

        let html = '';
        if (prevDoc) {
            html += `
                <button type="button" class="prev-next-btn prev" data-nav-doc="${this.escapeHtml(prevDoc.path)}">
                    <span class="prev-next-dir">Bài trước</span>
                    <span class="prev-next-title">${this.escapeHtml(prevDoc.title)}</span>
                </button>
            `;
        }
        if (nextDoc) {
            html += `
                <button type="button" class="prev-next-btn next" data-nav-doc="${this.escapeHtml(nextDoc.path)}">
                    <span class="prev-next-dir">Bài tiếp theo</span>
                    <span class="prev-next-title">${this.escapeHtml(nextDoc.title)}</span>
                </button>
            `;
        }

        footer.innerHTML = html;
        footer.querySelectorAll('[data-nav-doc]').forEach(btn => {
            btn.addEventListener('click', () => {
                this.loadDocument(btn.dataset.navDoc, true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });
    }

    initScrollSpy() {
        if (this.scrollSpyHandler) {
            window.removeEventListener('scroll', this.scrollSpyHandler);
        }

        const headings = Array.from(
            document.querySelectorAll('#wiki-reader-content h1[id], #wiki-reader-content h2[id], #wiki-reader-content h3[id], #wiki-reader-content h4[id]')
        );
        const tocLinks = Array.from(document.querySelectorAll('#wiki-toc-list .toc-link'));

        if (headings.length === 0 || tocLinks.length === 0) return;

        this.scrollSpyHandler = () => {
            const scrollPos = window.scrollY + 140;
            let currentId = headings[0].id;

            for (const h of headings) {
                if (h.offsetTop <= scrollPos) {
                    currentId = h.id;
                } else {
                    break;
                }
            }

            tocLinks.forEach(link => {
                link.classList.toggle('active', link.dataset.target === currentId);
            });
        };

        window.addEventListener('scroll', this.scrollSpyHandler, { passive: true });
        this.scrollSpyHandler();
    }

    closeMobileDrawers() {
        document.getElementById('wiki-sidebar-tree')?.classList.remove('mobile-open');
        document.getElementById('wiki-toc-sidebar')?.classList.remove('mobile-open');
        document.getElementById('wiki-mobile-backdrop')?.classList.remove('active');
    }

    bindEvents() {
        const btnOpenTree = document.getElementById('btn-open-mobile-tree');
        const btnCloseTree = document.getElementById('btn-close-mobile-tree');
        const btnOpenTOC = document.getElementById('btn-open-mobile-toc');
        const btnCloseTOC = document.getElementById('btn-close-mobile-toc');
        const backdrop = document.getElementById('wiki-mobile-backdrop');
        const sidebarTree = document.getElementById('wiki-sidebar-tree');
        const sidebarTOC = document.getElementById('wiki-toc-sidebar');

        btnOpenTree?.addEventListener('click', () => {
            this.closeMobileDrawers();
            sidebarTree?.classList.add('mobile-open');
            backdrop?.classList.add('active');
        });

        btnOpenTOC?.addEventListener('click', () => {
            this.closeMobileDrawers();
            sidebarTOC?.classList.add('mobile-open');
            backdrop?.classList.add('active');
        });

        btnCloseTree?.addEventListener('click', () => this.closeMobileDrawers());
        btnCloseTOC?.addEventListener('click', () => this.closeMobileDrawers());
        backdrop?.addEventListener('click', () => this.closeMobileDrawers());

        window.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                this.closeMobileDrawers();
            }
        });

        // Desktop sidebar & TOC toggles
        const layoutGrid = document.getElementById('wiki-layout-grid');
        document.getElementById('btn-toggle-sidebar')?.addEventListener('click', () => {
            layoutGrid?.classList.toggle('hide-sidebar');
        });

        document.getElementById('btn-toggle-toc')?.addEventListener('click', () => {
            layoutGrid?.classList.toggle('hide-toc');
        });

        // Tree toggle and document click
        const treeContainer = document.getElementById('wiki-tree-container');
        if (treeContainer) {
            treeContainer.addEventListener('click', e => {
                const header = e.target.closest('[data-cat-toggle]');
                if (header) {
                    const catId = header.dataset.catToggle;
                    const catBox = header.closest('.wiki-tree-category');
                    const itemsBox = catBox?.querySelector('.wiki-cat-items');
                    const chevron = header.querySelector('.cat-chevron');

                    if (this.collapsedCategories.has(catId)) {
                        this.collapsedCategories.delete(catId);
                        itemsBox?.classList.remove('collapsed');
                        chevron?.classList.remove('fa-chevron-right');
                        chevron?.classList.add('fa-chevron-down');
                        header.setAttribute('aria-expanded', 'true');
                    } else {
                        this.collapsedCategories.add(catId);
                        itemsBox?.classList.add('collapsed');
                        chevron?.classList.remove('fa-chevron-down');
                        chevron?.classList.add('fa-chevron-right');
                        header.setAttribute('aria-expanded', 'false');
                    }
                    return;
                }

                const item = e.target.closest('[data-doc-path]');
                if (item) {
                    this.loadDocument(item.dataset.docPath, true);
                }
            });
        }

        // Sidebar search
        const searchInput = document.getElementById('wiki-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', e => {
                this.searchQuery = e.target.value;
                this.renderFolderTree();
            });
        }

        // Font size controls
        document.getElementById('btn-font-smaller')?.addEventListener('click', () => {
            if (this.fontSize > 13) {
                this.fontSize -= 1;
                this.applyFontSize();
                try {
                    localStorage.setItem(this.fontSizeKey, String(this.fontSize));
                } catch (e) {}
            }
        });

        document.getElementById('btn-font-larger')?.addEventListener('click', () => {
            if (this.fontSize < 22) {
                this.fontSize += 1;
                this.applyFontSize();
                try {
                    localStorage.setItem(this.fontSizeKey, String(this.fontSize));
                } catch (e) {}
            }
        });

        // Copy raw Markdown
        const copyRawBtn = document.getElementById('btn-copy-raw');
        copyRawBtn?.addEventListener('click', async () => {
            if (!this.activeDocPath) return;
            const text = this.documentCache.get(this.activeDocPath);
            if (!text) return;
            try {
                await navigator.clipboard.writeText(text);
                const label = copyRawBtn.querySelector('.btn-label-desktop');
                if (label) label.textContent = 'Đã sao chép';
                copyRawBtn.title = 'Đã sao chép';
                setTimeout(() => {
                    if (label) label.textContent = 'Sao chép Markdown';
                    copyRawBtn.title = 'Sao chép mã nguồn Markdown';
                }, 1800);
            } catch (e) {}
        });

        // Print
        document.getElementById('btn-print-doc')?.addEventListener('click', () => {
            window.print();
        });

        // In-doc search
        const inDocSearch = document.getElementById('wiki-in-doc-search');
        if (inDocSearch) {
            inDocSearch.addEventListener('input', e => {
                this.searchInDocument(e.target.value);
            });
        }

        // Standalone theme toggle (works independently of main.js)
        const themeBtn = document.getElementById('btn-color-scheme');
        const themeIcon = document.getElementById('theme-toggle-icon');
        const themeMeta = document.querySelector('meta[name="theme-color"]');
        const syncStandaloneTheme = (scheme, persist = false) => {
            const normalized = scheme === 'light' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-color-scheme', normalized);
            if (themeIcon) {
                themeIcon.className = normalized === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
            }
            if (themeMeta) {
                themeMeta.setAttribute('content', normalized === 'dark' ? '#101220' : '#F8F8FC');
            }
            if (persist) {
                try {
                    localStorage.setItem('mahiru_color_scheme', normalized);
                } catch (e) {}
            }
            window.dispatchEvent(new CustomEvent('mahiru-theme-change', { detail: { scheme: normalized } }));
        };

        const currentTheme = document.documentElement.getAttribute('data-color-scheme') || 'dark';
        syncStandaloneTheme(currentTheme, false);
        themeBtn?.addEventListener('click', () => {
            const cur = document.documentElement.getAttribute('data-color-scheme') || 'dark';
            syncStandaloneTheme(cur === 'dark' ? 'light' : 'dark', true);
        });

        // Breadcrumb root button resets to first document
        document.getElementById('wiki-crumb-root')?.addEventListener('click', () => {
            if (this.allDocuments.length > 0) {
                this.loadDocument(this.allDocuments[0].path, true);
            }
        });

        // Theme change -> update Mermaid diagram colors
        window.addEventListener('mahiru-theme-change', () => {
            this.refreshMermaidTheme();
        });

        // Back/forward & hash changes
        const handleRoute = () => {
            const doc = this.resolveRequestedDoc();
            if (doc && doc !== this.activeDocPath) {
                this.loadDocument(doc, false);
            }
        };

        window.addEventListener('popstate', handleRoute);
        window.addEventListener('hashchange', handleRoute);
    }

    searchInDocument(term) {
        const container = document.getElementById('wiki-reader-content');
        if (!container) return;

        container.querySelectorAll('.wiki-highlight-text').forEach(el => {
            const parent = el.parentNode;
            parent.replaceChild(document.createTextNode(el.textContent), el);
            parent.normalize();
        });

        const badge = document.getElementById('in-doc-match-count');
        if (!term || !term.trim()) {
            if (badge) badge.textContent = '';
            return;
        }

        const cleanTerm = term.trim().toLowerCase();
        let matchCount = 0;

        const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
        const textNodes = [];
        let node;
        while ((node = walker.nextNode())) {
            const parentTag = node.parentNode?.nodeName;
            if (
                parentTag !== 'SCRIPT' &&
                parentTag !== 'STYLE' &&
                !node.parentNode?.closest('.wiki-code-block') &&
                !node.parentNode?.closest('.wiki-mermaid-diagram')
            ) {
                textNodes.push(node);
            }
        }

        textNodes.forEach(textNode => {
            const val = textNode.nodeValue;
            const index = val.toLowerCase().indexOf(cleanTerm);
            if (index !== -1) {
                const span = document.createElement('span');
                span.className = 'wiki-highlight-text';
                span.textContent = val.slice(index, index + cleanTerm.length);

                const after = textNode.splitText(index);
                after.nodeValue = after.nodeValue.slice(cleanTerm.length);
                textNode.parentNode.insertBefore(span, after);
                matchCount++;
            }
        });

        if (badge) {
            badge.textContent = matchCount > 0 ? `${matchCount} kết quả` : '0 kết quả';
        }

        const first = container.querySelector('.wiki-highlight-text');
        if (first) {
            first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    escapeHtml(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }
}

window.addEventListener('DOMContentLoaded', () => {
    window.mahiruWiki = new MahiruStaticWiki();
});
