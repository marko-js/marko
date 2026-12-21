// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = new Set();
	let value = 0;
	_html(`<button>next</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (value < 2) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "#text/0", resolveAfter(value, 3), (data) => {
					const $scope4_id = _scope_id();
					_html(`<span>${_text_mark($scope4_id, "#text/0", data)}</span>`);
					_scope($scope4_id, {}, "__tests__/template.marko", "8:6");
				});
				_subscribe($value__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "6:4"), "__tests__/template.marko/subscribe/value#1", 0);
				_resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html("loading");
			}, void 0, "__tests__/template.marko/content#2");
			_scope($scope1_id, {}, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		value,
		"ClosureScopes:value/3": $value__closures
	}, "__tests__/template.marko", 0, { value: "3:6" });
}, 1);
