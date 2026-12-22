// tags/child.marko
const $input_p__OR__input_q = /*@__PURE__*/ _or(4, ($scope) => _return($scope, $scope.c + $scope.d));
const $input_p$2 = /*@__PURE__*/ _const(2, $input_p__OR__input_q);

// tags/sync.marko
const $input_p__OR__double = ($scope) => _return($scope, $scope.c + $scope.c * 2);
const $input_p$1 = /*@__PURE__*/ _const(2, $input_p__OR__double);

// tags/wrap.marko
const $v$1 = _var_resume("e0", /*@__PURE__*/ _const(5, ($scope) => _return($scope, $scope.f)));
const $input_p = ($scope, input_p) => $input_p$2($scope.a, input_p);

// tags/local.marko
const $Double_content__input_a = /*@__PURE__*/ _closure_get(8, ($scope) => _return($scope, $scope._.f * 2), 0, "c2");
const $input_a__OR__value = /*@__PURE__*/ _or(7, ($scope) => _text($scope.c, $scope.g + $scope.f), 1, 1);
const $value = _var_resume("c0", /*@__PURE__*/ _const(6, $input_a__OR__value));
const $input_a__closure = /*@__PURE__*/ _closure($Double_content__input_a);
const $input_a = /*@__PURE__*/ _const(5, ($scope) => {
	$input_a__OR__value($scope);
	$input_a__closure($scope);
});

// template.marko
const $Row_content__text = /*@__PURE__*/ _const(2, ($scope) => _return($scope, $scope.c + "?"));
const $if_content__w = /*@__PURE__*/ _if_closure(7, 0, ($scope) => _text($scope.a, $scope._.y));
const $if_content__setup = $if_content__w;
const $Double_content__t = /*@__PURE__*/ _const(0, ($scope) => _return($scope, $scope.a));
const $Double_content__a = /*@__PURE__*/ _closure_get(33, ($scope) => $Double_content__t($scope, $scope._.v * 2), 0, "a8");
const $if = /*@__PURE__*/ _if(7, "<i> </i>", "D ", $if_content__setup);
const $a__OR__v = /*@__PURE__*/ _or(23, ($scope) => _text($scope.d, $scope.w + $scope.v), 1, 2);
const $a__OR__w = /*@__PURE__*/ _or(25, ($scope) => _text($scope.g, $scope.y + $scope.v), 1, 5);
const $a__OR__r = /*@__PURE__*/ _or(27, ($scope) => _text($scope.k, $scope.a0 + $scope.v), 1, 9);
const $a__OR__d = /*@__PURE__*/ _or(29, ($scope) => _text($scope.n, $scope.a2 + $scope.v), 1, 12);
const $a__OR__s = ($scope) => _text($scope.q, $scope.a4 + $scope.v);
const $a__OR__n = /*@__PURE__*/ _or(32, ($scope) => _text($scope.t, $scope.a5 + $scope.v), 1, 18);
const $a__closure = /*@__PURE__*/ _closure($Double_content__a);
const $a = /*@__PURE__*/ _let(21, ($scope) => {
	$input_p$2($scope.b, $scope.v);
	$input_p$2($scope.e, $scope.v > 0);
	$input_p$1($scope.o, $scope.v);
	$input_p($scope.r, $scope.v);
	$input_a($scope.u, $scope.v);
	$if($scope, $scope.v > 1 ? 0 : 1);
	$a__OR__v($scope);
	$a__OR__w($scope);
	$a__OR__r($scope);
	$a__OR__d($scope);
	$a__OR__s($scope);
	$a__OR__n($scope);
	$a__closure($scope);
});
const $setup__script = _script("a6", ($scope) => _on($scope.a, "click", function() {
	$a($scope, +$scope.v + 1);
}));
const $v = _var_resume("a0", /*@__PURE__*/ _const(22, ($scope) => {
	$Row_content__text($scope.i, $scope.w);
	$a__OR__v($scope);
}));
const $w = _var_resume("a1", /*@__PURE__*/ _const(24, ($scope) => {
	$a__OR__w($scope);
	$if_content__w($scope);
}));
const $r = _var_resume("a2", /*@__PURE__*/ _const(26, $a__OR__r));
const $d = _var_resume("a3", /*@__PURE__*/ _const(28, $a__OR__d));
const $s = _var_resume("a4", /*@__PURE__*/ _const(30));
const $n = _var_resume("a5", /*@__PURE__*/ _const(31, $a__OR__n));
