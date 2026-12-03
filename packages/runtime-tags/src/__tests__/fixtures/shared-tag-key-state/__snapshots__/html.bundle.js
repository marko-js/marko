// tags/tracker.marko
var tracker_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_name = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $shared = _shared("b1", ({ key }) => {
		const $scope1_id = _scope_id();
		_script($scope1_id, "b0", 0);
		_scope($scope1_id, { c: key });
	}, { key: input.name });
	$wi__input_name && _shared_scope($scope0_id, "b", $shared);
	_html(`<span>${_text_mark($scope0_id, "a", input.name, _write_guard($scope0_reason, 0))}</span>`);
	$wi__input_name && _scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let name = "a";
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	tracker_default({ name });
	_if(() => {}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "c")}<button class=show>show</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		e: name,
		a: _existing_scope($childScope)
	});
}, 1);
