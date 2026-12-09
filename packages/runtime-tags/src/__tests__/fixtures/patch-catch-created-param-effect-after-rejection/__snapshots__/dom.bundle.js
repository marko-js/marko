// tags/panel.marko
const $catch_content__input_label__script = _script_patch("b0 ^d", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope._.d);
});
const $catch_content__input_label = /*@__PURE__*/ _closure_get(5, ($scope) => {
	_text($scope.a, $scope._.d);
	$catch_content__input_label__script($scope);
}, "b1", 0, "b4", 0);
const $catch_content = _content$1("b3", "<em> </em>", "D ", $catch_content__input_label);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
function boom(message) {
	throw new Error(message);
}
const $if_content2__setup = ($scope) => _text($scope.a, boom("client"));
const $if_content__if = /*@__PURE__*/ _if(0, "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill_let("a0", 1, ($scope) => $if_content__if($scope, $scope.b ? 0 : 1));
const $label = /*@__PURE__*/ _fill_let("a3", 7, ($scope) => $input_label($scope.c, $scope.h));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.h + "!");
}));
