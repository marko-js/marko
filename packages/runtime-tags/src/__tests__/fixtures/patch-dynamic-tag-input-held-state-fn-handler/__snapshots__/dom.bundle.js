// template.marko
const $inputtag_content__input_title = /*@__PURE__*/ _closure_get(8, ($scope) => _text($scope.a, $scope._.e), "a2", 0, "a3", 0);
const $inputtag_content = _content("a1", " ", " ", $inputtag_content__input_title);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0, $inputtag_content);
const $input_tag__OR__inc = /*@__PURE__*/ _or(7, ($scope) => $dynamicTag($scope, $scope.d, ($_) => ({ onClick: $scope.g })), "a4");
const $inc2 = /*@__PURE__*/ _const(6, $input_tag__OR__inc);
const $count = /*@__PURE__*/ _fill_let("a5", 5, ($scope) => $inc2($scope, $inc($scope)));
const $inc = ($scope) => () => {
	$count($scope, +$scope.f + 1);
	document.getElementById("out").textContent = "v:" + $scope.f;
};
_resumed.a0 = $inc;
