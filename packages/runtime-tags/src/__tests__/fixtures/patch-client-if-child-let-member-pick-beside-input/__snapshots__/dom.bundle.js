// tags/member-box.marko
const $template = "<b> </b><button class=flip>flip</button>";
const $walks = "D l b";
const $input_a__OR__m = /*@__PURE__*/ _or_setup("b1", 10, ($scope) => _text($scope.a, $scope.j + $scope.f));
const $m = /*@__PURE__*/ _const(9, $input_a__OR__m);
const $obj_v__OR__obj_k = ($scope) => $m($scope, $scope.h ? $scope.i : "x");
const $obj = _let(6, ($scope) => {
	$obj_v($scope, $scope.g?.v);
	$obj_k($scope, $scope.g?.k);
	$obj_v__OR__obj_k($scope);
});
const $obj_v = /*@__PURE__*/ _const(7);
const $obj_k = /*@__PURE__*/ _const(8);
const $input_o = $obj;
const $input_a = /*@__PURE__*/ _const(5, $input_a__OR__m);
const $setup__script$1 = _script("b0", ($scope) => _on($scope.b, "click", function() {
	$obj($scope, {
		k: "K",
		v: false
	});
}));
const $setup = $setup__script$1;

// template.marko
const $if_content__input_o = /*@__PURE__*/ _register("a2", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_o($scope.a, $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_o._($scope);
	$if_content__input_a._($scope);
	$setup($scope.a);
};
const $if_content__input_a = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_a($scope.a, $scope._.f)));
const $if = /*@__PURE__*/ _if(0, $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.g);
}));
