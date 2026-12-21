// template.marko
const $if_content2__for = /*@__PURE__*/ _for_of_unkeyed(0, "<em> </em>", "D ", /* @__PURE__ */ _closure_get(2, ($scope) => _text($scope.a, $scope._._.b), ($scope) => $scope._._));
const $if_content2__setup = ($scope) => $if_content2__for($scope, [[1, 2]]);
const $if_content__unit = /*@__PURE__*/ _const(1);
const $if_content__if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content2__setup);
const $if_content__setup__$global_flag = /*@__PURE__*/ _fill_global("a2", ($scope) => $if_content__if($scope, $scope.$.flag ? 0 : 1), "flag");
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, "km");
	$if_content__setup__$global_flag($scope);
};
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
