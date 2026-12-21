// template.marko
const $Lazy_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $Lazy_content__$params = ($scope, $params2) => $Lazy_content__dynamicTag($scope, $params2[0].body);
const $Lazy_content = _content("b4", "<!><!><!>", "b%", 0, $Lazy_content__$params);
const $Hidden_content = _content("b3", "<p>hidden</p>");
const $Shown_content__input_title = /*@__PURE__*/ _closure_get_setup("b2", 8, ($scope) => _text($scope.b, $scope._.e), 0, "b6", 0);
const $Shown_content__setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	document.getElementById("out").textContent = "v:" + $scope._.e;
}));
const $Shown_content__setup = ($scope) => {
	$Shown_content__input_title($scope);
	$Shown_content__setup__script($scope);
};
const $Shown_content = _content("b0", "<button class=call> </button>", " D ", $Shown_content__setup);
