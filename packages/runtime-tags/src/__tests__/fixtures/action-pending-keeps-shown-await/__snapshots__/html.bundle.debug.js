// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = new Set();
	let value = "first";
	const $loadFn = _resume_scoped(function() {
		return value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "__tests__/template.marko_0/loadFn2", $scope0_id);
	let [load, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#5/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", pending ? "pending" : "idle")}</p><button>load</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", value, (v) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "#text/0", v)}</b>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "10:4");
		});
		_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "9:2"), "__tests__/template.marko_1_value#0:3/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<i>placeholder</i>");
	}, void 0, "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0_load#6");
	_scope($scope0_id, {
		$loadFn,
		load,
		"ClosureScopes:value/8": $value__closures
	}, "__tests__/template.marko", 0, {
		$loadFn: 0,
		load: "2:10"
	});
}, 1);
