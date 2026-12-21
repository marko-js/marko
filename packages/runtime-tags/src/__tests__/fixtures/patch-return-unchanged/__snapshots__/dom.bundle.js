// tags/blue.marko
const $template$3 = "";
const $walks$3 = "";
function $setup$1($scope) {
	_return($scope, "blue");
}
var blue_default = /*@__PURE__*/ _template("b", "", "", $setup$1);

// tags/green.marko
const $template$2 = "";
const $walks$2 = "";
function $setup($scope) {
	_return($scope, "green");
}
var green_default = /*@__PURE__*/ _template("c", "", "", $setup);

// tags/x.marko
const $template$1 = "";
const $walks$1 = "";
const $input_p__OR__input_q$1 = /*@__PURE__*/ _or_setup("e0", 4, ($scope) => _return($scope, $scope.c + $scope.d));
const $input_p$1 = /*@__PURE__*/ _const(2, $input_p__OR__input_q$1);
const $input_q$1 = /*@__PURE__*/ _const(3, $input_p__OR__input_q$1);
const $input$1 = ($scope, input) => {
	$input_p$1($scope, input.p);
	$input_q$1($scope, input.q);
};
var x_default = /*@__PURE__*/ _template("e", "", "", 0, $input$1);

// tags/y.marko
const $template = "";
const $walks = "";
const $input_p__OR__input_q = /*@__PURE__*/ _or_setup("f0", 4, ($scope) => _return($scope, $scope.c + $scope.d));
const $input_p = /*@__PURE__*/ _const(2, $input_p__OR__input_q);
const $input_q = /*@__PURE__*/ _const(3, $input_p__OR__input_q);
const $input = ($scope, input) => {
	$input_p($scope, input.p);
	$input_q($scope, input.q);
};
var y_default = /*@__PURE__*/ _template("f", "", "", 0, $input);

// tags/wrap.marko
const $dynamicTag$1 = /*@__PURE__*/ _dynamic_tag(0, 0, ($_) => $v$1);
const $v$1 = _var_resume("d0", /*@__PURE__*/ _const(5, ($scope) => _return($scope, $scope.f)));
const $input_a = ($scope, input_a) => $dynamicTag$1($scope, input_a ? x_default : y_default, ($_) => ({
	p: "k",
	q: "!"
}));

// template.marko
const $Row_content__text = /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c + "?"));
const $if_content__w = /*@__PURE__*/ _if_closure(6, 0, ($scope) => _text($scope.a, $scope._.t));
const $if_content__setup = $if_content__w;
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(1, 0, ($_) => $v);
const $dynamicTag2 = /*@__PURE__*/ _dynamic_tag(4, 0, ($_) => $w);
const $if = /*@__PURE__*/ _if(6, "<em> </em>", "D ", $if_content__setup);
const $dynamicTag3 = /*@__PURE__*/ _dynamic_tag(13, 0, ($_) => $color);
const $a__OR__v = /*@__PURE__*/ _or(18, ($scope) => _text($scope.d, $scope.r + $scope.q), 1, 2);
const $a__OR__r = /*@__PURE__*/ _or(21, ($scope) => _text($scope.j, $scope.u + $scope.q), 1, 8);
const $a__OR__n = /*@__PURE__*/ _or(23, ($scope) => _text($scope.m, $scope.w + $scope.q), 1, 11);
const $a__OR__color = /*@__PURE__*/ _or(25, ($scope) => _text($scope.p, $scope.y + $scope.q), 1, 14);
const $a = /*@__PURE__*/ _fill("a7", /*@__PURE__*/ _let(16, ($scope) => {
	$input_a($scope.k, $scope.q);
	$dynamicTag($scope, $scope.q ? x_default : y_default, ($_) => ({
		p: "k",
		q: "!"
	}));
	$dynamicTag2($scope, $scope.q ? x_default : y_default, ($_) => ({
		p: $scope.q > 0,
		q: "!"
	}));
	$if($scope, $scope.q > 1 ? 0 : 1);
	$dynamicTag3($scope, $scope.q ? blue_default : green_default);
	$a__OR__v($scope);
	$a__OR__r($scope);
	$a__OR__n($scope);
	$a__OR__color($scope);
}));
const $setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$a($scope, +$scope.q + 1);
}));
const $v = _var_resume("a0", /*@__PURE__*/ _const(17, ($scope) => {
	$Row_content__text($scope.h, $scope.r);
	$a__OR__v($scope);
}));
const $w = _var_resume("a1", /*@__PURE__*/ _const(19, $if_content__w));
const $r = _var_resume("a2", /*@__PURE__*/ _const(20, $a__OR__r));
const $n = _var_resume("a3", /*@__PURE__*/ _const(22, $a__OR__n));
const $color = _var_resume("a4", /*@__PURE__*/ _const(24, $a__OR__color));
