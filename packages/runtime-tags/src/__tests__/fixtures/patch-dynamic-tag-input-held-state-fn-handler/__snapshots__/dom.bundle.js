// template.marko
const $inputtag_content__input_title = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => _text($scope.a, $scope._.e), 0, "a5", 0);
const $inputtag_content = _content("a1", " ", " ", $inputtag_content__input_title);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0, $inputtag_content);
const $input_tag__OR__inc = /*@__PURE__*/ _or_setup("a4", 7, ($scope) => $dynamicTag($scope, $scope.d, ($_) => ({ onClick: $scope.g })));
const $inc2 = /*@__PURE__*/ _const(6, $input_tag__OR__inc);
const $count = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(5, ($scope) => $inc2($scope, $inc($scope))));
const $inc = ($scope) => () => {
	$count($scope, +$scope.f + 1);
	document.getElementById("out").textContent = "v:" + $scope.f;
};
_resumed.a0 = $inc;
