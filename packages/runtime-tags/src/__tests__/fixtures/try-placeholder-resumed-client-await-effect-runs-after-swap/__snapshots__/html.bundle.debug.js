// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	let show = false;
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				_html("<span>shown</span>");
				_script($scope3_id, "__tests__/template.marko/effect#3", 0);
				_scope($scope3_id, {}, "__tests__/template.marko", "7:4");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
		_await($scope1_id, "#text/1", resolveAfter(show ? "client" : "server", 1), (v) => {
			const $scope4_id = _scope_id();
			_html(`<div>${_text_mark($scope4_id, "#text/0", v)}</div>`);
			_scope($scope4_id, {}, "__tests__/template.marko", "13:4");
		});
		_subscribe($show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2"), "__tests__/template.marko/subscribe/show#1");
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "ClosureScopes:show/3": $show__closures }, "__tests__/template.marko", 0);
}, 1);
