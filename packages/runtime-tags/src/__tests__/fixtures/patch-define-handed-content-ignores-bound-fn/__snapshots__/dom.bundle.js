// tags/wrap.marko
const $fn = ($scope) => () => {
	document.getElementById("out").textContent = "v:" + $scope.e;
};
_bind_resume("b0 e", $fn);

// template.marko
const $Body_content__input_label = /*@__PURE__*/ _closure_get(6, ($scope) => _text($scope.a, $scope._.d), "a1", 0, "a2", 0);
const $Body_content = _content$1("a0", "<pre> </pre>", "D ", $Body_content__input_label);
