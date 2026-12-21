// tags/boundary.marko
var boundary_default = _template("__tests__/tags/boundary.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_content = _write_guard($scope0_reason, 0), $wi__input_content = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	_try($scope0_id, "#text/0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, $wg__input_content);
		$wi__input_content && _subscribe($input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/boundary.marko", "1:2"), "__tests__/tags/boundary.marko/subscribe/input_content#0", $wg__input_content);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading...");
	}, void 0, "__tests__/tags/boundary.marko/content#1");
	$wi__input_content && _scope($scope0_id, { "ClosureScopes:input_content/4": $input_content__closures }, "__tests__/tags/boundary.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = new Set();
	let count = 1;
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	boundary_default({ content: _content("__tests__/template.marko/content#1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "#text/0", count)}</span>`);
		_await($scope1_id, "#text/1", resolveAfter(0, 1), () => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", count)}</b>`);
			_subscribe($count__closures, _scope($scope2_id, { "ClosureSignalIndex:count/3": 1 }, "__tests__/template.marko", "6:4"), "__tests__/template.marko/subscribe/count#3");
		});
		_subscribe($count__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), "__tests__/template.marko/subscribe/count#2");
	}, $scope0_id) });
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		count,
		"ClosureScopes:count/3": $count__closures
	}, "__tests__/template.marko", 0, { count: "2:6" });
}, 1);
