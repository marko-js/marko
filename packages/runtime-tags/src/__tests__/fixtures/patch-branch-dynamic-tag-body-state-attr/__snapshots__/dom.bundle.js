// template.marko
const $inputtag_content__count = /*@__PURE__*/ _closure_get_setup("a2", 8, ($scope) => _attr($scope.a, "data-n", $scope._._.g), ($scope) => $scope._._);
const $inputtag_content = _content$1("a1", "<span>x</span>", " ", $inputtag_content__count);
const $count = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($inputtag_content__count)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.g + 1);
}));
