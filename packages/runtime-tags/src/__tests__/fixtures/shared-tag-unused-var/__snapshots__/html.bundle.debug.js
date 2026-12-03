// tags/tracker.marko
var tracker_default = _template("__tests__/tags/tracker.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/tracker.marko_0_#shared#1/shared", (attrs) => {
		const $scope1_id = _scope_id();
		const $return = attrs.name;
		_script($scope1_id, "__tests__/tags/tracker.marko_1_attrs_name#2", 0);
		_scope($scope1_id, { attrs_name: attrs?.name }, "__tests__/tags/tracker.marko", "1:2", { attrs_name: ["attrs.name", "1:16"] });
		return $return;
	}, { ...input });
	let unused = _shared_return($shared);
	$wi__input && _shared_scope($scope0_id, "#shared/1", $shared);
	_html(`<span>${_text_mark($scope0_id, "#text/0", input.name, _write_guard($scope0_reason, 1))}</span>`);
	$wi__input && _scope($scope0_id, {}, "__tests__/tags/tracker.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	tracker_default({ name: "a" });
	tracker_default({ name: "b" });
}, 1);
