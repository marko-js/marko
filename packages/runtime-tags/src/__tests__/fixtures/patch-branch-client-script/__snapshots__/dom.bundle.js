// template.marko
const $if_content__input_title__script = _script_patch("a0 ^e", ($scope) => document.querySelector("main").dataset.title = $scope._.e);
const $if_content__input_title = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_title__script, "a1");
const $if = /*@__PURE__*/ _if(0, "<p>big</p>", 0, $if_content__input_title);
const $count = /*@__PURE__*/ _fill_let("a3", 5, ($scope) => $if($scope, $scope.f > 1 ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.f + 1);
}));
