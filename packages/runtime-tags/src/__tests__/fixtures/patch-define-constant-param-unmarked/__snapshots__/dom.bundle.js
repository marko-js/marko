// template.marko
const $if_content__c = /*@__PURE__*/ _if_closure(0, 0, ($scope) => {
	_html($scope, $scope._.e, "a");
	_html($scope, $scope._.e, "b");
	_text($scope.c, $scope._.e);
	_attr($scope.d, "title", $scope._.e);
}, "a2");
const $D_content__if = /*@__PURE__*/ _if(0, "<div> </div><p> <b></b> </p><section></section>", "D lD c l ", $if_content__c);
const $D_content__open = /*@__PURE__*/ _closure_get(6, ($scope) => $D_content__if($scope, $scope._.f ? 0 : 1), "a3");
const $D_content__setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$open($scope._, !$scope._.f);
}));
const $open = /*@__PURE__*/ _fill_let("a4", 5, /* @__PURE__ */ _closure($D_content__open));
