// tags/shower.marko
var shower_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html(`<button>show</button>${_el_mark($scope0_id, "a")}<output>${_text_mark($scope0_id, "b", "")}</output>`);
	_script($scope0_id, "b0");
	_scope($scope0_id, { d: input });
});

// template.marko
let n = 0;
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const uid = "u" + ++n;
	_html(`<label${_attr("for", `${uid}-${input.name}`)}>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 2))}</label>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 1))}<input${_attr_input_value($scope0_id, "c", input.value)}${_attr("id", `${uid}-${input.name}`)}${_attr("name", input.name)}>${_el_mark($scope0_id, "c", _write_guard($scope0_reason, 0))}`);
	shower_default({ getId: _resume_scoped(function() {
		return uid;
	}, "a0", $scope0_id) });
	_scope($scope0_id, { j: uid });
}, 1);
