// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	let show = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", resolveAfter("loaded", 2), (value) => {
					const $scope4_id = _scope_id();
					_html(_escape(value));
				}, 0);
				_scope($scope3_id, {}, "__tests__/template.marko", "5:4");
				return 0;
			}
		}, $scope1_id, "#text/0");
		_html("<div>settled</div>");
		_subscribe($show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), "__tests__/template.marko/subscribe/show#1");
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("LOADING...");
	}, void 0, "__tests__/template.marko/content#2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		show,
		"ClosureScopes:show/3": $show__closures
	}, "__tests__/template.marko", 0, { show: "2:6" });
}, 1);
