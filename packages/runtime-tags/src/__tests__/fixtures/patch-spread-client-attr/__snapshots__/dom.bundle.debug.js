// template.marko
const $template = "<main><div>x</div></main>";
const $walks = "D l";
const $input_attrs__script = _script("__tests__/template.marko/effect/input_attrs#1", ($scope) => _attrs_script($scope, "#div/0"));
const $input_attrs = /*@__PURE__*/ _const("input_attrs", ($scope) => {
	_attrs_partial($scope, "#div/0", $scope.input_attrs, { "data-mounted": 1 });
	$input_attrs__script($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _debug_el_read($scope["#div/0"]).setAttribute("data-mounted", ""));
const $setup = $setup__script;
const $input = ($scope, input) => $input_attrs($scope, input.attrs);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", $setup, $input);
