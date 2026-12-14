// template.marko
const $template = "<main><input><p> </p></main>";
const $walks = "D bD m";
function read(reads, value) {
	reads.count++;
	return value;
}
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;D bD ;<main><input><p> </p></main>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_value = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const reads = { count: 0 };
	_html(`<main><input${_attr_input_value($scope0_id, "#input/0", read(reads, input.value), 0, 1, $scope0_reason, 0)}>${_el_mark($scope0_id, "#input/0", _write_guard($scope0_reason, 0))}<p>${_text_mark($scope0_id, "#text/1", reads.count, 0, 0, 0)}</p></main>`);
	$ui__input_value && _patch_write($scope0_id, "PatchWrite:reads", reads, 1);
	_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_0_input_value#4_reads#5/setup");
	_scope($scope0_id, { reads: $ui__input_value && reads }, "__tests__/template.marko", 0, { reads: "5:8" });
}, 1);
