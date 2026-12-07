// tags/child.marko
const $Leaf_content__walks = "D l";
const $Leaf_content__template = "<u> </u>";
const $Inner_content__walks = /*@__PURE__*/ ((_w0) => `D lD l/${_w0}&`)($Leaf_content__walks);
const $Inner_content__template = /*@__PURE__*/ ((_w0) => `<i> </i><b> </b>${_w0}`)($Leaf_content__template);
const $Outer_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Inner_content__walks);
const $Outer_content__template = $Inner_content__template;
const $template$1 = $Outer_content__template;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Outer_content__walks);
const $Leaf_content__q = ($scope, q) => _text($scope["#text/0"], q);
const $Leaf_content__$params = ($scope, $params2) => $Leaf_content__$temp($scope, $params2[0]);
const $Leaf_content__$temp = ($scope, $temp) => $Leaf_content__q($scope, $temp.q);
const $Inner_content__input_x = /*@__PURE__*/ _closure_get("input_x/5", ($scope) => _text($scope["#text/0"], $scope._._.input_x), ($scope) => $scope._._, "__tests__/tags/child.marko_2_input_x#0:3/subscribe");
const $Inner_content__setup = ($scope) => {
	$Inner_content__input_x($scope);
	$Inner_content__k($scope);
	$Inner_content__v($scope);
};
const $Inner_content__k = /*@__PURE__*/ _closure_get("k/6", ($scope) => _text($scope["#text/1"], $scope._.k), 0, "__tests__/tags/child.marko_2_k#1:3/subscribe");
const $Inner_content__v = /*@__PURE__*/ _closure_get("v/7", ($scope) => $Leaf_content__q($scope["#childScope/2"], $scope._.v), 0, "__tests__/tags/child.marko_2_v#1:5/subscribe");
const $Outer_content__v__closure = /*@__PURE__*/ _closure($Inner_content__v);
const $Outer_content__v = /*@__PURE__*/ _const("v", $Outer_content__v__closure);
const $Outer_content__input_x__OR__k = /*@__PURE__*/ _or(4, ($scope) => $Outer_content__v($scope, $scope._.input_x + $scope.k));
const $Outer_content__input_x = /*@__PURE__*/ _closure_get("input_x/5", $Outer_content__input_x__OR__k, 0, "__tests__/tags/child.marko_1_input_x#0:3/subscribe");
const $Outer_content__setup = ($scope) => {
	$Outer_content__input_x($scope);
	$scope["#childScope/0"]._ = $scope;
	$Inner_content__setup($scope["#childScope/0"]);
};
const $Outer_content__k__closure = /*@__PURE__*/ _closure($Inner_content__k);
const $Outer_content__k = /*@__PURE__*/ _const("k", ($scope) => {
	$Outer_content__input_x__OR__k($scope);
	$Outer_content__k__closure($scope);
});
const $Outer_content__$params = ($scope, $params3) => $Outer_content__$temp($scope, $params3[0]);
const $Outer_content__$temp = ($scope, $temp2) => $Outer_content__k($scope, $temp2.k);
function $setup$1($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Outer_content__setup($scope["#childScope/0"]);
}
const $input_k = ($scope, input_k) => $Outer_content__k($scope["#childScope/0"], input_k);
const $input = ($scope, input) => {
	$input_x($scope, input.x);
	$input_k($scope, input.k);
};
const $input_x__closure = /*@__PURE__*/ _closure($Outer_content__input_x, $Inner_content__input_x);
const $input_x = /*@__PURE__*/ _const("input_x", $input_x__closure);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>inc</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $x = /*@__PURE__*/ _let("x/2", ($scope) => {
	$input_x($scope["#childScope/0"], $scope.x);
	$input_k($scope["#childScope/0"], $scope.x);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$x($scope, +$scope.x + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$x($scope, 1);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
