// tags/panel.marko
const $if_content__input_label__script = _script_patch(_filled_id("b2 ^^e"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope._._.e);
});
const $if_content__input_label = /*@__PURE__*/ _closure_get_setup("b3", 7, ($scope) => {
	_text($scope.a, $scope._._.e);
	$if_content__input_label__script($scope);
}, ($scope) => $scope._._, "b7", 0);
const $catch_content__if = /*@__PURE__*/ _if(1, "<em> </em>", "D ", $if_content__input_label);
const $catch_content__input_show = /*@__PURE__*/ _closure_get_setup("b1", 6, ($scope) => $catch_content__if($scope, $scope._.d ? 0 : 1), 0, "b5", 0);
const $catch_content__setup = $catch_content__input_show;
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b0", "<b> </b><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $input_label__closure = /*@__PURE__*/ _closure($if_content__input_label);
const $input_label = /*@__PURE__*/ _const(4, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_label($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.g + "!");
}));
