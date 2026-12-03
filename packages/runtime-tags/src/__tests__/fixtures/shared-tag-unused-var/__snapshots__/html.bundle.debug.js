// tags/tracker.marko
var tracker_default = _template("__tests__/tags/tracker.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/tracker.marko_0_#shared#1/shared", () => {
		const $scope1_id = _scope_id();
		const $return = 1;
		_script($scope1_id, "__tests__/tags/tracker.marko_1", 0);
		return $return;
	});
	let unused = _shared_return($shared);
	_html(`<span>${_text_mark($scope0_id, "#text/0", input.name, _write_guard($scope0_reason, 0))}</span>`);
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/tracker.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	tracker_default({ name: "a" });
	tracker_default({ name: "b" });
}, 1);
