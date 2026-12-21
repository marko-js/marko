// template.marko
const $Box_content__walks = "D l b";
const $Box_content__template = "<b> </b><button class=flip>flip</button>";
const $Outer_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Box_content__walks);
const $Outer_content__template = $Box_content__template;
const $Box_content__a2__OR__x__OR__y = /*@__PURE__*/ _or_setup("a7", 8, ($scope) => _text($scope.a, $scope.g + $scope.h + $scope.f), 2);
const $Box_content__x = _let(6, $Box_content__a2__OR__x__OR__y);
const $Box_content__y = _let(7, $Box_content__a2__OR__x__OR__y);
const $Box_content__o = ($scope, o2) => {
	$Box_content__x($scope, o2);
	$Box_content__y($scope, o2);
};
const $Box_content__a = /*@__PURE__*/ _const(5, $Box_content__a2__OR__x__OR__y);
const $Box_content__setup = _script("a3", ($scope) => _on($scope.b, "click", function() {
	$Box_content__x($scope, "X");
	$Box_content__y($scope, "Y");
}));
const $Outer_content__setup = ($scope) => $Box_content__setup($scope.a);
const $Outer_content__o = ($scope, o) => $Box_content__o($scope.a, o);
const $Outer_content__a = ($scope, a) => $Box_content__a($scope.a, a);
const $if_content__input_o = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $Outer_content__o($scope.a, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_a._($scope);
	$Outer_content__setup($scope.a);
};
const $if_content__input_a = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $Outer_content__a($scope.a, $scope._.f)));
const $if = /*@__PURE__*/ _if(0, $Outer_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Outer_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.g);
}));
