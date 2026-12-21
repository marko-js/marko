// template.marko
const $template = "<ul></ul>";
const $walks = " b";
const $setup = ($_) => {};
const $for_content__$params = ($scope, row) => {
	_attr_class_item($scope["#li/0"], "selected", row?.selected);
	_text($scope["#text/1"], row?.label);
};
const $for = /*@__PURE__*/ _for_of("#ul/0", "<li class=\"flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm\"> </li>", " D ", 0, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, "id"]);
const $input = ($scope, input) => $input_rows($scope, input.rows);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
