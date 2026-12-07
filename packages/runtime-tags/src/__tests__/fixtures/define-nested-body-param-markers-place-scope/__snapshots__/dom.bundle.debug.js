// tags/child.marko
const $Inner_content__walks = "D l";
const $Inner_content__template = "<b> </b>";
const $Outer_content__walks = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)($Inner_content__walks);
const $Outer_content__template = /*@__PURE__*/ ((_w0) => `<i> </i>${_w0}`)($Inner_content__template);
const $template$1 = $Outer_content__template;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Outer_content__walks);
const $Inner_content__x__OR__p = /*@__PURE__*/ _or(4, ($scope) => _text($scope["#text/0"], $scope._.x + $scope.p));
const $Inner_content__x = /*@__PURE__*/ _closure_get("x/5", $Inner_content__x__OR__p, 0, "__tests__/tags/child.marko_2_x#1:4/subscribe");
const $Inner_content__setup = $Inner_content__x;
const $Inner_content__p = /*@__PURE__*/ _const("p", $Inner_content__x__OR__p);
const $Inner_content__$params = ($scope, $params3) => $Inner_content__$temp($scope, $params3[0]);
const $Inner_content__$temp = ($scope, $temp2) => $Inner_content__p($scope, $temp2.p);
const $Outer_content__input_label = /*@__PURE__*/ _closure_get("input_label/4", ($scope) => {
	_text($scope["#text/0"], $scope._.input_label);
	$Inner_content__p($scope["#childScope/1"], $scope._.input_label);
}, 0, "__tests__/tags/child.marko_1_input_label#0:3/subscribe");
const $Outer_content__setup = ($scope) => {
	$Outer_content__input_label($scope);
	$scope["#childScope/1"]._ = $scope;
	$Inner_content__setup($scope["#childScope/1"]);
};
const $Outer_content__tag_input_x__closure = /*@__PURE__*/ _closure($Inner_content__x);
const $Outer_content__tag_input_x = /*@__PURE__*/ _const("x", $Outer_content__tag_input_x__closure);
const $Outer_content__$params = ($scope, $params2) => $Outer_content__$temp($scope, $params2[0]);
const $Outer_content__$temp = ($scope, $temp) => $Outer_content__tag_input_x($scope, $temp.x);
function $setup$1($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Outer_content__setup($scope["#childScope/0"]);
	$Outer_content__tag_input_x($scope["#childScope/0"], 1);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($Outer_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button>inc</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)($walks$1);
const $n = /*@__PURE__*/ _let("n/2", ($scope) => $input_label($scope["#childScope/0"], $scope.n));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$n($scope, 0);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
