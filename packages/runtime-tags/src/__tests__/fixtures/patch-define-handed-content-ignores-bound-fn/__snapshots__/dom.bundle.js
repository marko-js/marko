// tags/wrap.marko
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_resumed[_filled_id("b0 e")] = $fn;

// template.marko
const $Body_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 6, ($scope) => _text($scope.a, $scope._.d), 0, "a2", 0);
const $Body_content = _content$1("a0", "<pre> </pre>", "D ", $Body_content__input_label);
