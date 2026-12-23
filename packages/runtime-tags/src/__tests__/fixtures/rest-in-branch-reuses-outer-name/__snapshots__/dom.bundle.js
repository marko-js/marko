// template.marko
const $if_content__label = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.b, $scope._.e));
const $if_content__setup = ($scope) => {
	$if_content__label._($scope);
	$if_content__$link._($scope);
};
const $if_content__$link__script = _script("a1", ($scope) => _attrs_script($scope, "a"));
const $if_content__$link = /*@__PURE__*/ _if_closure(0, 0, ($scope) => {
	_attrs($scope, "a", $scope._.f);
	$if_content__$link__script($scope);
});
const $for_content__if = /*@__PURE__*/ _if(0, "<a> </a>", " D ", $if_content__setup);
const $for_content__open = /*@__PURE__*/ _for_closure(1, ($scope) => $for_content__if($scope, $scope._.g ? 0 : 1), 9);
const $open = /*@__PURE__*/ _let(6, $for_content__open);
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.g);
}));
