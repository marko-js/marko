// template.marko
const $template = "<textarea></textarea><span> </span>";
const $walks = " bD l";
const $value = /*@__PURE__*/ _let("value/2", ($scope) => {
	_attr_textarea_value($scope, "#textarea/0", $scope.value, $valueChange($scope));
	_text($scope["#text/1"], $scope.value);
});
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _attr_textarea_value_script($scope, "#textarea/0"));
function $setup($scope) {
	$value($scope, "hello");
	$setup__script($scope);
}
const $valueChange = ($scope) => (_new_value) => $value($scope, _new_value);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
