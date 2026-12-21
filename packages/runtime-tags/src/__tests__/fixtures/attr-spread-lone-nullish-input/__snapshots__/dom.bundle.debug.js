// template.marko
const $template = "<input>";
const $walks = " b";
const $setup = ($_) => {};
const $attrs__script = _script("__tests__/template.marko/effect/attrs#0", ($scope) => _attrs_script($scope, "#input/0"));
const $attrs = /*@__PURE__*/ _const("attrs", ($scope) => {
	_attrs($scope, "#input/0", $scope.attrs, _controllable_input);
	$attrs__script($scope);
});
const $input = ($scope, input) => $attrs($scope, input.attrs);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);
