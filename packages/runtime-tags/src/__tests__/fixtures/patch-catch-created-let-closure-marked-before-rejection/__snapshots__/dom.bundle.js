// template.marko
function boom(message) {
	throw new Error(message);
}
const $if_content2__setup = ($scope) => _text($scope.a, boom("client"));
const $if_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill("a13", /*@__PURE__*/ _let(1, ($scope) => $if_content__if($scope, $scope.b ? 0 : 1)));
const $catch_content2__q__script = _script("a4", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.d);
});
const $catch_content2__q = /*@__PURE__*/ _fill("a10", /*@__PURE__*/ _let(3, ($scope) => {
	_text($scope.b, $scope.d);
	$catch_content2__q__script($scope);
}));
const $catch_content2__input_label = /*@__PURE__*/ _closure_get_setup("a6", 9, ($scope) => {
	_text($scope.c, $scope._.g);
	$catch_content2__q($scope, $scope._.g);
}, 0, "a8", 1);
const $catch_content2__setup__script = _script("a5", ($scope) => _on($scope.a, "click", function() {
	$catch_content2__q($scope, $scope.d + "!");
}));
const $catch_content2__setup = ($scope) => {
	$catch_content2__input_label($scope);
	$catch_content2__setup__script($scope);
};
const $catch_content2 = _content$1("a3", "<button class=q> </button><em> </em>", " D lD ", $catch_content2__setup);
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("a1", 9, ($scope) => _text($scope.a, $scope._.g), 0, "a8", 0);
const $catch_content = _content$1("a0", "<i> </i>", "D ", $catch_content__input_label);
