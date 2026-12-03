// tags/cell.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
const $shared_content__value = /*@__PURE__*/ _let("value/3", ($scope) => _return($scope, $scope.value));
const $shared_content__setup = ($scope) => _return_change($scope, $valueChange($scope));
const $shared_content__$params = ($scope, $temp) => $shared_content__value($scope, `${$temp.key}:`);
const $shared = /*@__PURE__*/ _shared("#shared/2", "__tests__/tags/cell.marko_0_#shared#2/shared", ($_) => $value, 0, 0, $shared_content__setup, $shared_content__$params);
const $value = _shared_var_resume("__tests__/tags/cell.marko_0_value#7/var", /*@__PURE__*/ _const("value", ($scope) => _text($scope["#text/1"], $scope.value)), "#shared/2");
const $input_name = ($scope, input_name) => {
	_attr_class($scope["#button/0"], input_name);
	$shared($scope, ($_) => ({ key: input_name }));
};
const $setup__script$1 = _script("__tests__/tags/cell.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	_var_change($scope["BranchScopes:#shared/2"], $scope.value + "!", "value");
}));
const $setup$1 = $setup__script$1;
const $input = ($scope, input) => $input_name($scope, input.name);
const $valueChange = ($scope) => function(next) {
	$shared_content__value($scope, next);
};
_resumed["__tests__/tags/cell.marko_1/valueChange"] = $valueChange;
var cell_default = /*@__PURE__*/ _template("__tests__/tags/cell.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1, _w2) => `${_w0}${_w1}${_w2}<button class=rename>rename</button>`)($template$1, $template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1, _w2) => `/${_w0}&/${_w1}&/${_w2}& b`)($walks$1, $walks$1, $walks$1);
const $name = /*@__PURE__*/ _let("name/4", ($scope) => $input_name($scope["#childScope/2"], $scope.name));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/3"], "click", function() {
	$name($scope, "b");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_name($scope["#childScope/0"], "a");
	$setup$1($scope["#childScope/1"]);
	$input_name($scope["#childScope/1"], "b");
	$setup$1($scope["#childScope/2"]);
	$name($scope, "a");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
