// tags/panel.marko
const $if_content2__input_a__OR__input_b = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._._.e + ":" + JSON.stringify($scope._._.f)));
const $if_content2__input_a = /*@__PURE__*/ _closure_get(7, $if_content2__input_a__OR__input_b, ($scope) => $scope._._, "c0");
const $if_content2__setup = ($scope) => {
	$if_content2__input_a($scope);
	$if_content2__input_b($scope);
};
const $if_content2__input_b = /*@__PURE__*/ _closure_get(8, $if_content2__input_a__OR__input_b, ($scope) => $scope._._, "c1");
const $if_content__if = /*@__PURE__*/ _if(0, "<i> </i>", "D ", $if_content2__setup);
const $if_content__input_show = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__if($scope, $scope._.d ? 0 : 1));
const $if = /*@__PURE__*/ _if(0, "<span></span>", " ", $if_content__input_show);
const $input_show$1 = /*@__PURE__*/ _const(3, ($scope) => {
	$if($scope, $scope.d ? 0 : 1);
	$if_content__input_show($scope);
});
const $input_a__closure = /*@__PURE__*/ _closure($if_content2__input_a);
const $input_a$1 = /*@__PURE__*/ _const(4, $input_a__closure);
const $input_b__closure = /*@__PURE__*/ _closure($if_content2__input_b);
const $input_b$1 = /*@__PURE__*/ _const(5, $input_b__closure);

// tags/mid.marko
const $input_a = ($scope, input_a) => {
	$input_a$1($scope.a, input_a);
	$input_b$1($scope.b, input_a);
	$input_b$1($scope.c, input_a);
};
const $input_b = ($scope, input_b) => {
	$input_b$1($scope.a, input_b);
	$input_a$1($scope.b, input_b);
};
const $input_show = ($scope, input_show) => {
	$input_show$1($scope.a, input_show);
	$input_show$1($scope.b, input_show);
	$input_show$1($scope.c, input_show);
};

// template.marko
const $n = /*@__PURE__*/ _let(10, ($scope) => {
	$input_a$1($scope.b, $scope.k);
	$input_b$1($scope.c, $scope.k);
	$input_a$1($scope.d, $scope.k);
	$input_b$1($scope.d, $scope.k);
	$input_show$1($scope.e, $scope.k % 2 === 0);
	$input_a$1($scope.f, $scope.k);
	$input_show$1($scope.f, $scope.k % 2 === 0);
	$input_b$1($scope.g, { value: $scope.k });
	$input_a($scope.h, $scope.k);
	$input_b($scope.i, $scope.k);
	$input_show($scope.i, $scope.k % 2 === 0);
});
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.k + 1);
}));
