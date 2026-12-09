// template.marko
const $if_content2__label = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.e), "a0");
const $Panel_content__if = /*@__PURE__*/ _if(0, "<em> </em>", "D ", $if_content2__label);
const $Panel_content__isOpen = ($scope, isOpen) => $Panel_content__if($scope, isOpen ? 0 : 1);
const $Panel_content__label__script = _script_patch("a2 e", ($scope) => console.log("effect", $scope.e));
const $if_content__o = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $Panel_content__isOpen($scope.a, $scope._.g), "a7");
const $o = /*@__PURE__*/ _fill_let("a6", 6, $if_content__o);
const $setup__script = _script("a5", ($scope) => _on($scope.b, "click", function() {
	$o($scope, !$scope.g);
}));
