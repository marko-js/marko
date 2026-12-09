// template.marko
const $template = "<form></form>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko; ;<form></form>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell; ;<input type=radio name=size>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<form>");
	_for_of([
		"s",
		"m",
		"l"
	], (size) => {
		const $scope1_id = _scope_id(), $ui__input_size = _unfilled_if($scope0_reason, 0);
		_html(`<input${_attr_input_checkedValue($scope1_id, "#input/0", input.size, 0, size, 1, $scope0_reason, 0)} type=radio name=size>${_el_mark($scope1_id, "#input/0", _write_guard($scope0_reason, 0))}`);
		$ui__input_size && _patch_write($scope1_id, "PatchWrite:size", size, 1);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_size#0:3_size#2/setup");
		_scope($scope1_id, {
			size: $ui__input_size && size,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:4", { size: "2:8" });
	}, 0, $scope0_id, "#form/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", 0, 0);
	_html(`</form>${_el_mark($scope0_id, "#form/0")}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
