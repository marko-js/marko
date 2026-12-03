// tags/tracker.marko
var tracker_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("b1", () => {
		const $scope1_id = _scope_id();
		const $return = 1;
		_script($scope1_id, "b0", 0);
		return $return;
	});
	_shared_return($shared);
	_html(`<span>${_text_mark($scope0_id, "a", input.name, _write_guard($scope0_reason, 0))}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	_scope_id();
	tracker_default({ name: "a" });
	tracker_default({ name: "b" });
}, 1);
