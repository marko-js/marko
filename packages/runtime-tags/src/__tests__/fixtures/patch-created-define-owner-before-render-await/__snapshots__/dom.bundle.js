// tags/panel.marko
const $Leaf_content__walks = " D l";
const $Leaf_content__template = "<button class=inc> </button>";
const $Leaf_content__v__OR__n = /*@__PURE__*/ _or(6, ($scope) => _text($scope.b, $scope.e + $scope.f));
const $Leaf_content__n = _let(5, $Leaf_content__v__OR__n);
const $Leaf_content__setup__script = _script("b6", ($scope) => _on($scope.a, "click", function() {
	$Leaf_content__n($scope, +$scope.f + 1);
}));
const $Leaf_content__setup = ($scope) => {
	$Leaf_content__n($scope, 0);
	$Leaf_content__setup__script($scope);
};
const $Leaf_content__v = /*@__PURE__*/ _const(4, $Leaf_content__v__OR__n);
const $await_content__q = /*@__PURE__*/ _closure_get_setup("b4", 7, ($scope) => $Box_content__v($scope.a, $scope._._.f), ($scope) => $scope._._);
const $if_content2__q = /*@__PURE__*/ _closure_get_setup("b3", 7, ($scope) => $Leaf_content__v($scope.a, "r" + $scope._._.f), ($scope) => $scope._._);
const $if_content2__setup = ($scope) => {
	$if_content2__q($scope);
	$Leaf_content__setup($scope.a);
};
const $Box_content__v__OR__n = /*@__PURE__*/ _or(7, ($scope) => _text($scope.b, $scope.f + $scope.g));
const $Box_content__n = /*@__PURE__*/ _fill("b10", /*@__PURE__*/ _let(6, $Box_content__v__OR__n));
const $Box_content__setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$Box_content__n($scope, +$scope.g + 1);
}));
const $Box_content__if = /*@__PURE__*/ _if(2, $Leaf_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Leaf_content__walks), $if_content2__setup);
const $Box_content__v = /*@__PURE__*/ _const(5, ($scope) => {
	$Box_content__if($scope, $scope.f ? 0 : 1);
	$Box_content__v__OR__n($scope);
});
const $q = /*@__PURE__*/ _fill("b7", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($if_content2__q, $await_content__q)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$q($scope, $scope.f + "!");
}));
