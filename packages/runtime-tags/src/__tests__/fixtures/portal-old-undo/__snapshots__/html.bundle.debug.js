// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $open__closures = new Set();
	let open = true;
	let other = false;
	_html(`<button id=go>go</button>${_el_mark($scope0_id, "#button/0")}<button id=two>take</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "#text/0", resolveAfter("done", 1), (v) => {
			const $scope4_id = _scope_id();
			_html(`<span>${_escape(v)}</span>`);
		}, 0);
	}, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (open) {
				const $scope3_id = _scope_id();
				_portal_class("body", "busy");
				_portal_attr("body", "data-mode", "loading");
				_portal_resume($scope3_id, "__tests__/template.marko_3_#portal_resume#0/portal", 1);
				_scope($scope3_id, {}, "__tests__/template.marko", "8:6");
				return 0;
			}
		}, $scope1_id, "#text/0");
		_subscribe($open__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:4"), "__tests__/template.marko_1_open#0:4/subscribe");
	}, void 0, "__tests__/template.marko_1*content");
	_if(() => {
		if (other) {
			const $scope5_id = _scope_id();
			_portal_class("body", "busy");
			_portal_attr("body", "data-mode", "other");
			_portal_resume($scope5_id, "__tests__/template.marko_5_#portal_resume#0/portal", 1);
			_scope($scope5_id, {}, "__tests__/template.marko", "12:2");
			return 0;
		}
	}, $scope0_id, "#text/3");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		open,
		"ClosureScopes:open/6": $open__closures
	}, "__tests__/template.marko", 0, { open: "2:6" });
}, 1);
