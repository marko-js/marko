// template.marko
function read(reads, value) {
	reads.count++;
	return value;
}
_shells({ a: "a;D bD ;<main><input><p> </p></main>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_value = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const reads = { count: 0 };
	_html(`<main><input${_attr_input_value($scope0_id, "a", read(reads, input.value), 0, 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}<p>${_text_mark($scope0_id, "b", reads.count, 0, 0, 0)}</p></main>`);
	$ui__input_value && _patch_write($scope0_id, "wf", reads, 1);
	_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a0");
	_scope($scope0_id, { f: $ui__input_value && reads });
}, 1);
