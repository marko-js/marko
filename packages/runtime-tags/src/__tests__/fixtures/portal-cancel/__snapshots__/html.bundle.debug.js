// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", resolveAfter("done", 1), (v) => {
					const $scope4_id = _scope_id();
					_portal_attr("body", "data-mode", "done");
					_portal_resume($scope4_id, "__tests__/template.marko_4_#portal_resume#1/portal", 1);
					_portal_body("body", () => {
						const $scope5_id = _scope_id();
						_html("<span id=late>late</span>");
					}, $scope4_id, "#portal/2");
					_html(`<span>${_escape(v)}</span>`);
				}, 0);
			}, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_portal_class("body", "busy");
				_portal_resume($scope3_id, "__tests__/template.marko_3_#portal_resume#0/portal", 1);
				_html("<span>loading</span>");
			}, void 0, "__tests__/template.marko_3*content");
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "2:6" });
}, 1);
