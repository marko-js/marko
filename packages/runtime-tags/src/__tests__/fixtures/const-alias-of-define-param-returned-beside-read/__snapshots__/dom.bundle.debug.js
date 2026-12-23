// template.marko
const $Field_content__walks = "D l";
const $Field_content__template = "<b> </b>";
const $template = /*@__PURE__*/ ((_w0) => `<button>+</button>${_w0}<p> </p>`)($Field_content__template);
const $walks = /*@__PURE__*/ ((_w0) => ` b0${_w0}&D l`)($Field_content__walks);
const $Field_content__value = /*@__PURE__*/ _const("value", ($scope) => {
	_text($scope["#text/0"], $scope.value);
	$Field_content__current($scope, $scope.value);
});
const $Field_content__current = ($scope) => _return($scope, $scope.value);
const $Field_content__$params = ($scope, $params2) => $Field_content__$temp($scope, $params2[0]);
const $Field_content__$temp = ($scope, $temp) => $Field_content__value($scope, $temp.value);
const $count = /*@__PURE__*/ _let("count/4", ($scope) => $Field_content__value($scope["#childScope/1"], $scope.count));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	_var($scope, "#childScope/1", $current);
	$count($scope, 0);
	$setup__script($scope);
}
const $current = _var_resume("__tests__/template.marko/var/current#0", ($scope, current) => _text($scope["#text/3"], current));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
