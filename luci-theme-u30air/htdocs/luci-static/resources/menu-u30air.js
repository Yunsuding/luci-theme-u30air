'use strict';
'require baseclass';
'require ui';

return baseclass.extend({
	__init__() {
		ui.menu.load().then(L.bind(this.render, this));
		this.bindGlobalEvents();
	},

	bindGlobalEvents() {
		const toggleBtn = document.querySelector('#u30-menu-toggle');
		const backdrop = document.querySelector('#u30-nav-backdrop');

		if (toggleBtn) {
			toggleBtn.addEventListener('click', (ev) => {
				ev.preventDefault();
				ev.stopPropagation();
				const isOpen = document.body.classList.toggle('u30-nav-open');
				toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
			});
		}

		if (backdrop) {
			backdrop.addEventListener('click', () => this.closeDrawer());
		}

		document.addEventListener('click', (ev) => {
			if (!ev.target.closest || !ev.target.closest('#topmenu')) {
				this.closeDropdowns();
			}
		});

		document.addEventListener('keydown', (ev) => {
			if (ev.key === 'Escape') {
				this.closeDropdowns();
				this.closeDrawer();
			}
		});

		window.addEventListener('resize', () => {
			if (window.innerWidth > 768) {
				this.closeDrawer();
			}
		});
	},

	closeDrawer() {
		document.body.classList.remove('u30-nav-open');
		const toggleBtn = document.querySelector('#u30-menu-toggle');
		if (toggleBtn) {
			toggleBtn.setAttribute('aria-expanded', 'false');
		}
	},

	closeDropdowns(exceptLi) {
		document.querySelectorAll('#topmenu > li.dropdown.open').forEach((li) => {
			if (li !== exceptLi) {
				li.classList.remove('open');
				const trigger = li.querySelector(':scope > a.menu');
				if (trigger) trigger.setAttribute('aria-expanded', 'false');
			}
		});
	},

	render(tree) {
		let node = tree;
		let url = '';

		this.renderModeMenu(tree);

		if (L.env.dispatchpath.length >= 3) {
			for (let i = 0; i < 3 && node; i++) {
				node = node.children ? node.children[L.env.dispatchpath[i]] : null;
				url = url + (url ? '/' : '') + L.env.dispatchpath[i];
			}

			if (node) {
				this.renderTabMenu(node, url);
			}
		}
	},

	renderTabMenu(tree, url, level) {
		const container = document.querySelector('#tabmenu');
		if (!container) return E([]);

		const ul = E('ul', { 'class': 'tabs' });
		const children = ui.menu.getChildren(tree);
		let activeNode = null;

		children.forEach((child) => {
			const isActive = (L.env.dispatchpath[3 + (level || 0)] == child.name);
			const activeClass = isActive ? ' active' : '';
			const className = 'tabmenu-item-%s%s'.format(child.name, activeClass);

			ul.appendChild(E('li', { 'class': className }, [
				E('a', { 'href': L.url(url, child.name) }, [ _(child.title) ])
			]));

			if (isActive) activeNode = child;
		});

		if (ul.children.length === 0) return E([]);

		container.appendChild(ul);
		container.style.display = '';

		if (activeNode) {
			this.renderTabMenu(activeNode, url + '/' + activeNode.name, (level || 0) + 1);
		}

		return ul;
	},

	renderMainMenu(tree, url, level) {
		const ul = level
			? E('ul', { 'class': 'dropdown-menu' })
			: document.querySelector('#topmenu');
		if (!ul) return E([]);

		const children = ui.menu.getChildren(tree);
		if (children.length === 0 || level > 1) return E([]);

		const activeTop = L.env.dispatchpath[1];
		const activeSub = L.env.dispatchpath[2];

		children.forEach((child) => {
			const submenu = this.renderMainMenu(child, url + '/' + child.name, (level || 0) + 1);
			const hasSub = Boolean(submenu && submenu.firstElementChild);
			const isActive = level
				? (activeSub === child.name)
				: (activeTop === child.name);

			const liClasses = [];
			if (!level && hasSub) liClasses.push('dropdown');
			if (isActive) liClasses.push('active');

			const linkAttrs = {
				'href': hasSub ? '#' : L.url(url, child.name),
				'class': (!level && hasSub) ? 'menu' : ''
			};

			if (!level && hasSub) {
				linkAttrs['aria-haspopup'] = 'true';
				linkAttrs['aria-expanded'] = 'false';
			}

			const a = E('a', linkAttrs, [ _(child.title) ]);
			const li = E('li', { 'class': liClasses.join(' ') }, [ a, submenu ]);

			if (!level && hasSub) {
				a.addEventListener('click', (ev) => {
					ev.preventDefault();
					ev.stopPropagation();
					const willOpen = !li.classList.contains('open');
					this.closeDropdowns(li);
					li.classList.toggle('open', willOpen);
					a.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
				});
			}

			ul.appendChild(li);
		});

		ul.style.display = '';
		return ul;
	},

	renderModeMenu(tree) {
		const ul = document.querySelector('#modemenu');
		if (!ul) return;

		const children = ui.menu.getChildren(tree);

		children.forEach((child, index) => {
			const isActive = L.env.requestpath.length
				? child.name === L.env.requestpath[0]
				: index === 0;

			ul.appendChild(E('li', { 'class': isActive ? 'active' : '' }, [
				E('a', { 'href': L.url(child.name) }, [ _(child.title) ])
			]));

			if (isActive) {
				this.renderMainMenu(child, child.name);
			}
		});

		if (ul.children.length > 1) {
			ul.style.display = '';
		}
	}
});
