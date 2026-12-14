// template.marko
const $portal_content__portal = /*@__PURE__*/ _portal("<span>two</span>");
const $portal_content__setup = ($scope) => _portal_place($scope, "#a", (el) => $portal_content__portal($scope, el));
const $if_content__portal = /*@__PURE__*/ _portal("<span>one</span>", 0, $portal_content__setup);
const $if_content__setup = ($scope) => {
	_portal_place($scope, "#a", (el) => $if_content__portal($scope, el));
	_portal_place($scope, "#a", (el) => $if_content__portal2($scope, el));
};
const $if_content__portal2 = /*@__PURE__*/ _portal("<span>three</span>");
const $if = /*@__PURE__*/ _if(0, 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let(4, ($scope) => $if($scope, $scope.e ? 0 : 1));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.e);
}));
