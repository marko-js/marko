// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = new Set();
	let value = resolveAfter("document", 1);
	_html(`<button>reject</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "#text/0", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "#text/0", value, (text) => {
				const $scope5_id = _scope_id();
				_html(_text_mark($scope5_id, "#text/0", text));
				_scope($scope5_id, {}, "__tests__/template.marko", "7:6");
			});
			_subscribe($value__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "6:4"), "__tests__/template.marko/subscribe/value#1", 0);
			_resume_branch($scope2_id);
		}, void 0, (error) => {
			const $scope4_reason = _scope_reason();
			const $scope4_id = _scope_id();
			_html(`caught ${_text_mark($scope4_id, "#text/0", error.message, _write_guard($scope4_reason, 0) * 2)}`);
			_write_if($scope4_reason, 0) && _scope($scope4_id, {}, "__tests__/template.marko", "8:6");
		}, 0, "__tests__/template.marko/content#3");
		_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2");
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { "ClosureScopes:value/3": $value__closures }, "__tests__/template.marko", 0);
}, 1);
