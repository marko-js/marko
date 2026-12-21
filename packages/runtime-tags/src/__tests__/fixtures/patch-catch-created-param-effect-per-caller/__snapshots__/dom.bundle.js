// tags/panel.marko
const $catch_content__input_label__OR__input_name__script = _script_patch(_filled_id("b1 ^d ^e"), ($scope) => {
	{
		const runs = globalThis.effectRunsByCaller ||= {};
		runs[$scope._.e] = (runs[$scope._.e] || 0) + 1;
		console.log("effect", $scope._.e, $scope._.d);
	}
});
const $catch_content__input_label__OR__input_name = /*@__PURE__*/ _or_setup("b7", 1, $catch_content__input_label__OR__input_name__script);
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("b2", 6, ($scope) => {
	_text($scope.a, $scope._.d);
	$catch_content__input_label__OR__input_name($scope);
}, 0, "b5", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__input_name($scope);
};
const $catch_content__input_name = /*@__PURE__*/ _closure_get_setup("b3", 7, $catch_content__input_label__OR__input_name, 0, "b6", 0);
const $catch_content = _content$1("b0", "<em> </em>", "D ", $catch_content__setup);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, ($scope) => $input_label($scope.b, $scope.h)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.h + "!");
}));
