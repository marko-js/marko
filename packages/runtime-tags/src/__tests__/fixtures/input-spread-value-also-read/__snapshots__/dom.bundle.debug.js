// tags/my-input.marko
const $template$1 = "<input><span> </span>";
const $walks$1 = " bD l";
const $setup$1 = ($_) => {};
const $input__script = _script("__tests__/tags/my-input.marko/effect/input#0", ($scope) => _attrs_script($scope, "#input/0"));
const $input = /*@__PURE__*/ _const("input", ($scope) => {
	_attrs($scope, "#input/0", $scope.input, _controllable_input);
	_text($scope["#text/1"], $scope.input.value);
	$input__script($scope);
});
var my_input_default = /*@__PURE__*/ _template("__tests__/tags/my-input.marko", $template$1, $walks$1, 0, $input);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $value = /*@__PURE__*/ _let("value/1", ($scope) => $input($scope["#childScope/0"], {
	value: $scope.value,
	valueChange: $valueChange($scope)
}));
function $setup($scope) {
	$value($scope, "hi");
}
const $valueChange = ($scope) => (_new_value) => $value($scope, _new_value);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
