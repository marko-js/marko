// tags/fold.marko
const $inputbspan_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $inputbspan_content__input_content = /*@__PURE__*/ _closure_get(7, ($scope) => $inputbspan_content__dynamicTag($scope, $scope._._.f), "b1", ($scope) => $scope._._, "b5", 0);
const $inputbspan_content = /*@__PURE__*/ _content$1("b0", "<!><!><!>", "b%", $inputbspan_content__input_content);
_content_closures_resume($inputbspan_content);
const $inputadiv_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0, $inputbspan_content);
const $inputadiv_content__input_b = /*@__PURE__*/ _closure_get(6, ($scope) => $inputadiv_content__dynamicTag($scope, $scope._.e || "span"), "b3", 0, "b4", 0);
const $inputadiv_content = /*@__PURE__*/ _content$1("b2", "<!><!><!>", "b%", $inputadiv_content__input_b);
_content_closures_resume($inputadiv_content);

// template.marko
const $fold_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	document.body.dataset.out = JSON.stringify({
		...$scope._._.b,
		on: !$scope._._.b.on
	});
}));
