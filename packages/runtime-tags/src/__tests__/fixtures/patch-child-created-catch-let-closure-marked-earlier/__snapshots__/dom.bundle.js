// tags/panel.marko
const $catch_content2__q__script = _script("b4", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.d);
});
const $catch_content2__q = /*@__PURE__*/ _fill("b11", /*@__PURE__*/ _let(3, ($scope) => {
	_text($scope.b, $scope.d);
	$catch_content2__q__script($scope);
}));
const $catch_content2__input_label = /*@__PURE__*/ _closure_get_setup("b6", 8, ($scope) => {
	_text($scope.c, $scope._._.e);
	$catch_content2__q($scope, $scope._._.e);
}, ($scope) => $scope._._, "b8", 1);
const $catch_content2__setup__script = _script("b5", ($scope) => _on($scope.a, "click", function() {
	$catch_content2__q($scope, $scope.d + "!");
}));
const $catch_content2__setup = ($scope) => {
	$catch_content2__input_label($scope);
	$catch_content2__setup__script($scope);
};
const $catch_content2 = _content$1("b3", "<button class=q> </button><em> </em>", " D lD ", $catch_content2__setup);
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("b1", 8, ($scope) => _text($scope.a, $scope._.e), 0, "b8", 0);
const $catch_content = _content$1("b0", "<i> </i>", "D ", $catch_content__input_label);
