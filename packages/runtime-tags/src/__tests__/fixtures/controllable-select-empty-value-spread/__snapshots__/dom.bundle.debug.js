// template.marko
const $template = "<select><option>-- choose --</option><option value=a>A</option><option value=b>B</option></select><output> </output>";
const $walks = " D lD l";
const $value = /*@__PURE__*/ _let("value/3", ($scope) => {
	_attr_select_value($scope, "#select/0", $scope.value, $valueChange($scope));
	_text($scope["#text/2"], $scope.value === undefined ? "undefined" : "value=" + $scope.value);
});
const $placeholder__script = _script("__tests__/template.marko/effect/placeholder#1", ($scope) => _attrs_script($scope, "#option/1"));
const $placeholder = /*@__PURE__*/ _const("placeholder", ($scope) => {
	_attrs($scope, "#option/1", $scope.placeholder);
	$placeholder__script($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _attr_select_value_script($scope, "#select/0"));
function $setup($scope) {
	$value($scope, "");
	$placeholder($scope, { value: "" });
	$setup__script($scope);
}
const $valueChange = ($scope) => function(v) {
	$value($scope, v);
};
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
