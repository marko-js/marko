// tags/tracker.marko
var tracker_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $shared = _shared("b1", (attrs) => {
		const $scope1_id = _scope_id();
		const $return = attrs.name;
		_script($scope1_id, "b0", 0);
		_scope($scope1_id, { c: attrs?.name });
		return $return;
	}, { ...input });
	_shared_return($shared);
	$wi__input && _shared_scope($scope0_id, "b", $shared);
	_html(`<span>${_text_mark($scope0_id, "a", input.name, _write_guard($scope0_reason, 1))}</span>`);
	$wi__input && _scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	tracker_default({ name: "a" });
	tracker_default({ name: "b" });
}, 1);
