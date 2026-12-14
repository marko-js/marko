// template.marko
const $template = "<ul></ul>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko; ;<ul></ul>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell; D ;<li class=\"flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm\"> </li>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<ul>");
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		_html(`<li${_attr_class_items("flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm", { selected: row.selected }, $scope1_id, "#li/0", $scope0_reason, 0)}>${_text_mark($scope1_id, "#text/1", row.label, $wg__input_rows, $scope0_reason, 0)}</li>${_el_mark($scope1_id, "#li/0", $wg__input_rows)}`);
		_scope($scope1_id, {}, "__tests__/template.marko", "2:4");
	}, "id", $scope0_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "#ul/0")}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
