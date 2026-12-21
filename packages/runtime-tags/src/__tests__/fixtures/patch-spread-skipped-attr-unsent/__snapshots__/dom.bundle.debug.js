// template.marko
const $template = "<div id=static>x</div>";
const $walks = " b";
const $setup = ($_) => {};
const $input_attrs__script = _script("__tests__/template.marko/effect/input_attrs#0", ($scope) => _attrs_script($scope, "#div/0"));
const $input_attrs = /*@__PURE__*/ _const("input_attrs", ($scope) => {
	_attrs_partial($scope, "#div/0", $scope.input_attrs, { id: 1 });
	$input_attrs__script($scope);
});
const $input = ($scope, input) => $input_attrs($scope, input.attrs);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
