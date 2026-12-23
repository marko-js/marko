// tags/child.marko
const $active = /*@__PURE__*/ _const(4, ($scope) => _return($scope, $scope.e + "!"));
const $input_count$1 = ($scope, input_count) => $active($scope, input_count > 0);
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	console.log($scope.e);
}));

// tags/pair.marko
const $input_active__OR__input_suffix = /*@__PURE__*/ _or(4, ($scope) => _return($scope, $scope.c + $scope.d));
const $input_active$1 = /*@__PURE__*/ _const(2, $input_active__OR__input_suffix);
const $input_suffix$1 = /*@__PURE__*/ _const(3, $input_active__OR__input_suffix);

// tags/wrap.marko
const $value = _var_resume("e0", /*@__PURE__*/ _const(6, ($scope) => _return($scope, $scope.g)));
const $input_active = ($scope, input_active) => $input_active$1($scope.a, input_active);
const $input_suffix = ($scope, input_suffix) => $input_suffix$1($scope.a, input_suffix);

// tags/panel.marko
const $Row_content__active$1 = /*@__PURE__*/ _const(1, ($scope) => _return($scope, $scope.b + "!"));
const $Row_content__input_count = /*@__PURE__*/ _closure_get(8, ($scope) => $Row_content__active$1($scope, $scope._.f > 0), 0, "d3");
const $Row_content__setup__script = _script("d2", ($scope) => _on($scope.a, "click", function() {
	console.log($scope.b);
}));
const $input_count__OR__r = /*@__PURE__*/ _or(7, ($scope) => _text($scope.c, $scope.g + $scope.f), 1, 1);
const $r = _var_resume("d0", /*@__PURE__*/ _const(6, $input_count__OR__r));
const $input_count__closure = /*@__PURE__*/ _closure($Row_content__input_count);
const $input_count = /*@__PURE__*/ _const(5, ($scope) => {
	$input_count__OR__r($scope);
	$input_count__closure($scope);
});

// template.marko
const $Row_content__active__OR__suffix = /*@__PURE__*/ _or(4, ($scope) => _return($scope, $scope.c + $scope.d));
const $Row_content__active = /*@__PURE__*/ _const(2, $Row_content__active__OR__suffix);
const $Row_content__suffix = /*@__PURE__*/ _const(3, $Row_content__active__OR__suffix);
const $if_content__c = /*@__PURE__*/ _if_closure(10, 0, ($scope) => _text($scope.a, $scope._.u));
const $if = /*@__PURE__*/ _if(10, "<i> </i>", "D ", $if_content__c);
const $count__OR__a = ($scope) => _text($scope.e, $scope.r + $scope.p);
const $count__OR__b = /*@__PURE__*/ _or(19, ($scope) => _text($scope.h, $scope.s + $scope.p), 1, 6);
const $count__OR__d = /*@__PURE__*/ _or(22, ($scope) => _text($scope.n, $scope.v + $scope.p), 1, 12);
const $count = /*@__PURE__*/ _let(15, ($scope) => {
	$input_count$1($scope.c, $scope.p);
	$input_active$1($scope.f, $scope.p > 0);
	$input_active($scope.i, $scope.p > 0);
	$Row_content__active($scope.l, $scope.p > 0);
	$input_count($scope.o, $scope.p);
	$if($scope, $scope.p > 1 ? 0 : 1);
	$count__OR__a($scope);
	$count__OR__b($scope);
	$count__OR__d($scope);
});
const $suffix = /*@__PURE__*/ _let(16, ($scope) => {
	$input_suffix$1($scope.f, $scope.q);
	$input_suffix($scope.i, $scope.q);
	$Row_content__suffix($scope.l, $scope.q);
});
const $setup__script = _script("a4", ($scope) => {
	_on($scope.a, "click", function() {
		$count($scope, +$scope.p + 1);
	});
	_on($scope.b, "click", function() {
		$suffix($scope, $scope.q + "!");
	});
});
const $a = _var_resume("a0", /*@__PURE__*/ _const(17));
const $b = _var_resume("a1", /*@__PURE__*/ _const(18, $count__OR__b));
const $c = _var_resume("a2", /*@__PURE__*/ _const(20, $if_content__c));
const $d = _var_resume("a3", /*@__PURE__*/ _const(21, $count__OR__d));
