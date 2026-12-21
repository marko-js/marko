// tags/label-view.marko
var label_view_default = _template("__tests__/tags/label-view.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<output>${_text_mark($scope0_id, "#text/1", input.get(), _write_guard($scope0_reason, 0))}</output>${_el_mark($scope0_id, "#output/0")}`);
	_script($scope0_id, "__tests__/tags/label-view.marko/effect/get#0");
	_scope($scope0_id, { get: input.get }, "__tests__/tags/label-view.marko", 0, { get: "1:10" });
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let upper = false;
	const up = _resume_scoped(() => "U" + input.title, "__tests__/template.marko/fn/$up#0", $scope0_id);
	const low = _resume_scoped(() => "l" + input.title, "__tests__/template.marko/fn/$low#1", $scope0_id);
	_set_scope_reason(2);
	const $childScope = _peek_scope_id();
	label_view_default({ get: upper ? up : low });
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_scope($scope0_id, {
		input_title: input.title,
		upper,
		up,
		low,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		upper: "1:6",
		up: "2:8",
		low: "3:8"
	});
}, 1);
