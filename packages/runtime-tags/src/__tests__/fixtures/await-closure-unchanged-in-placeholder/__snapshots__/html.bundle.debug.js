// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 1;
	_html(`<button>set</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", resolveAfter(0, 1), () => {
			const $scope2_id = _scope_id();
			_html(`<span>${_text_mark($scope2_id, "#text/0", count)}</span>`);
			_script($scope2_id, "__tests__/template.marko/effect#1");
			_subscribe($count__closures, _scope($scope2_id, {}, "__tests__/template.marko", "6:4"), "__tests__/template.marko/subscribe/count#2");
		});
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2");
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("loading...");
	}, void 0, "__tests__/template.marko/content#3");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "ClosureScopes:count/3": $count__closures }, "__tests__/template.marko", 0);
}, 1);
