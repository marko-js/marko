// template.marko
const $wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $wrap_content__$params = ($scope, $params2) => $wrap_content__dynamicTag($scope, $params2[0].body);
const $wrap_content = _content$1("a4", "<!><!><!>", "b%", 0, $wrap_content__$params);
const $Hidden_content = _content$1("a3", "<p>hidden</p>");
const $Shown_content__input_title = /*@__PURE__*/ _closure_get_setup("a2", 7, ($scope) => _text($scope.b, $scope._.d), 0, "a6", 0);
const $Shown_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	document.getElementById("out").textContent = "v:" + $scope._.d;
}));
const $Shown_content__setup = ($scope) => {
	$Shown_content__input_title($scope);
	$Shown_content__setup__script($scope);
};
const $Shown_content = _content$1("a0", "<button class=call> </button>", " D ", $Shown_content__setup);
