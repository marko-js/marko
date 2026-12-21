// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_delayed = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_delayed__closures = new Set();
	let first = input.name;
	_html(`<button>${_text_mark($scope0_id, "#text/1", first)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/2", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.delayed, (name) => {
			const $scope3_id = _scope_id();
			let second = name;
			_html(`<button>${_text_mark($scope3_id, "#text/1", second)}</button>${_el_mark($scope3_id, "#button/0")}`);
			_script($scope3_id, "__tests__/template.marko/effect#3");
			_scope($scope3_id, { second }, "__tests__/template.marko", "4:4", { second: "5:10" });
		});
		$wi__input_delayed && _subscribe($input_delayed__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), "__tests__/template.marko/subscribe/input_delayed#1", 0);
		$wi__input_delayed && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#2");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		first,
		"ClosureScopes:input_delayed/8": $wi__input_delayed && $input_delayed__closures
	}, "__tests__/template.marko", 0, { first: "1:6" });
}, 1);
