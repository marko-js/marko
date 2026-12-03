// tags/tracker.marko
var tracker_default = _template("__tests__/tags/tracker.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_name = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/tracker.marko_0_#shared#1/shared", ({ key }) => {
		const $scope1_id = _scope_id();
		_script($scope1_id, "__tests__/tags/tracker.marko_1_key#2", 0);
		_scope($scope1_id, { key }, "__tests__/tags/tracker.marko", "1:2", { key: "1:11" });
	}, { key: input.name });
	$wi__input_name && _shared_scope($scope0_id, "#shared/1", $shared);
	_html(`<span>${_text_mark($scope0_id, "#text/0", input.name, _write_guard($scope0_reason, 0))}</span>`);
	$wi__input_name && _scope($scope0_id, {}, "__tests__/tags/tracker.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let name = "a";
	let show = false;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	tracker_default({ name });
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(2);
			const $childScope2 = _peek_scope_id();
			tracker_default({ name });
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "#button/2")}<button class=show>show</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		name,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { name: "1:6" });
}, 1);
