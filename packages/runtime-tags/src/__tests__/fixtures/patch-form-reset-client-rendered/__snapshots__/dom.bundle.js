// template.marko
const $if_content__input_plain = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(1, 0, ($scope) => _attr_input_value_default($scope, "a", $scope._.g)));
const $if_content__setup__script = _script("a2", ($scope) => _attr_input_value_script($scope, "b"));
const $if_content__setup = ($scope) => {
	$if_content__input_plain._($scope);
	$if_content__text._($scope);
	$if_content__setup__script($scope);
};
const $if_content__text = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _attr_input_value($scope, "b", $scope._.i, $valueChange($scope)));
const $if = /*@__PURE__*/ _if(1, "<form method=POST action=/save><input name=plain><input name=text><button>save</button></form>", "D b ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(7, ($scope) => $if($scope, $scope.h ? 0 : 1)));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$open($scope, true);
}));
const $text = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(8, ($scope) => {
	_text($scope.c, $scope.i);
	$if_content__text($scope);
}));
const $valueChange = ($scope) => (_new_text) => $text($scope._, _new_text);
_resumed.a0 = $valueChange;
