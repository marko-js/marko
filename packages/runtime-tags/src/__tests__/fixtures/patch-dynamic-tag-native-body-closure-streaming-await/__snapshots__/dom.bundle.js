// tags/fold.marko
const $inputasdiv_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $inputasdiv_content__input_content = /*@__PURE__*/ _closure_get(5, ($scope) => $inputasdiv_content__dynamicTag($scope, $scope._.e), "b1", 0, "b2", 0);
const $inputasdiv_content = /*@__PURE__*/ _content$1("b0", "<!><!><!>", "b%", $inputasdiv_content__input_content);
_content_closures_resume($inputasdiv_content);

// template.marko
const $placeholder_content = _content$1("a8", "loading");
const $fold_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	document.body.dataset.out = JSON.stringify({
		...$scope._._._._.e,
		on: !$scope._._._._.e.on,
		v: $scope._._.c
	});
}));
