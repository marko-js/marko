// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_portal_class("body", "foo");
			_portal_attr("body", "data-mode", "open");
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#0/portal", 1);
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_portal_class("body", "foo");
			_portal_attr("body", "data-mode", "closed");
			_portal_resume($scope2_id, "__tests__/template.marko_2_#portal_resume#0/portal", 1);
			_scope($scope2_id, {}, "__tests__/template.marko", "6:2");
			return 1;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
