// template.marko
const $Inner_content__walks = " bD l";
const $Inner_content__template = "<script>window.fromInner = (window.fromInner || 0) + 1<\/script><p> </p>";
const $Outer_content__walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Inner_content__walks);
const $Outer_content__template = $Inner_content__template;
const $if_content__setup = ($scope) => {
	$scope.a._ = $scope._;
	$Outer_content__setup($scope.a);
};
const $Inner_content__input_label = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.b, $scope._._.f), "a1", ($scope) => $scope._._, "a4", 0);
const $Inner_content__setup = ($scope) => {
	$Inner_content__input_label($scope);
	_attr_nonce($scope, "a");
};
const $Outer_content__setup = ($scope) => {
	$scope.a._ = $scope;
	$Inner_content__setup($scope.a);
};
const $if = /*@__PURE__*/ _if(1, $Outer_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Outer_content__walks), $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("a5", 6, ($scope) => $if($scope, $scope.g ? 0 : 1));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));
