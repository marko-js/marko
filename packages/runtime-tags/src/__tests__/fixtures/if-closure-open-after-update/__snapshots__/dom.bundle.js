// tags/panel.marko
const $if_content2__input_a = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.a, $scope._._.e), ($scope) => $scope._._, "b1");
const $if_content2__setup = $if_content2__input_a;
const $if_content__input_b__OR__x = /*@__PURE__*/ _or(4, ($scope) => _text($scope.c, $scope.d + $scope._.f));
const $if_content__input_b = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_b__OR__x);
const $if_content__if = /*@__PURE__*/ _if(0, "<span> </span>", "D ", $if_content2__setup);
const $if_content__y = /*@__PURE__*/ _let(5, ($scope) => $if_content__if($scope, $scope.f ? 0 : 1));
const $if_content__x = /*@__PURE__*/ _let(3, ($scope) => {
	$if_content__y($scope, $scope.d);
	$if_content__input_b__OR__x($scope);
});
const $if_content__setup__script = _script("b0", ($scope) => _on($scope.b, "click", function() {
	$if_content__x($scope, 2);
}));
const $if_content__setup = ($scope) => {
	$if_content__input_b._($scope);
	$if_content__x($scope, 1);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if(0, "<!><!><button> </button>", "b%b D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input_a__closure = /*@__PURE__*/ _closure($if_content2__input_a);
const $input_a = /*@__PURE__*/ _const(4, $input_a__closure);

// template.marko
const $value = /*@__PURE__*/ _let(3, ($scope) => $input_a($scope.c, $scope.d));
const $show = /*@__PURE__*/ _let(4, ($scope) => $input_show($scope.c, $scope.e));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.a, "click", function() {
		$value($scope, +$scope.d + 1);
	});
	_on($scope.b, "click", function() {
		$show($scope, !$scope.e);
	});
});
