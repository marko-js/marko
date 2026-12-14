// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "#button/0")}<div id=a></div><div id=b></div>`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_portal_class("div:not(.taken)", "taken");
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#0/portal", 1, { "Portal:1": "div:not(.taken)" }, 1, "Portal:1");
			_portal_body("div:not(.taken)", () => {
				const $scope2_id = _scope_id();
				_html("<span>modal</span>");
			}, $scope1_id, "#portal/1");
			_script($scope1_id, "__tests__/template.marko_1", 0);
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_html("<aside id=first></aside><aside id=second></aside>");
	_portal_class("aside:not(.taken)", "taken");
	_portal_resume($scope0_id, 0, 1, { "Portal:1": "aside:not(.taken)" }, 1, "Portal:1");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
