// child.marko
const $if_content__setup__$global_brand__script = _fill_global_script("a0", ($scope) => console.log("effect", $scope.$.brand), "brand");
const $if = /*@__PURE__*/ _if(1, "<em> </em>", "D ", /* @__PURE__ */ _fill_global("a0", ($scope) => {
	_text($scope.a, $scope.$.brand + "km");
	$if_content__setup__$global_brand__script($scope);
}, "brand"));
const $open = /*@__PURE__*/ _fill_let("a2", 2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.c);
}));
