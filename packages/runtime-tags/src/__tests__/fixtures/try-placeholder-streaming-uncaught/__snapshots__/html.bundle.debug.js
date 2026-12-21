// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = new Set();
	const $count__closures = new Set();
	let value = resolveAfter("document", 1);
	let count = 0;
	_html(`<button>reject</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", value, (text) => {
			const $scope3_id = _scope_id();
			_html(_text_mark($scope3_id, "#text/0", text));
			_scope($scope3_id, {}, "__tests__/template.marko", "7:4");
		});
		_html(`<button>${_text_mark($scope1_id, "#text/2", count)}</button>${_el_mark($scope1_id, "#button/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect#1");
		_subscribe($count__closures, _subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), "__tests__/template.marko/subscribe/value#2"), "__tests__/template.marko/subscribe/count#3");
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#4");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		count,
		"ClosureScopes:value/4": $value__closures,
		"ClosureScopes:count/5": $count__closures
	}, "__tests__/template.marko", 0, { count: "4:6" });
}, 1);
