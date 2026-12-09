// template.marko
const $if_content__input_plain = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _attr_input_value_default($scope, "a", $scope._.g), "a2");
const $if_content__setup__script = _script("a1", ($scope) => _attr_input_value_script($scope, "b"));
const $if_content__setup = ($scope) => {
	$if_content__input_plain._($scope);
	$if_content__text._($scope);
	$if_content__setup__script($scope);
};
const $if_content__text = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _attr_input_value($scope, "b", $scope._.i, $valueChange($scope)));
const $if = /*@__PURE__*/ _if(1, "<form method=POST action=/save><input name=plain><input name=text><button>save</button></form>", "D b ", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("a4", 7, ($scope) => $if($scope, $scope.h ? 0 : 1));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$open($scope, true);
}));
const $text = /*@__PURE__*/ _fill_let("a5", 8, ($scope) => {
	_text($scope.c, $scope.i);
	$if_content__text($scope);
});
const $valueChange = ($scope) => (_new_text) => $text($scope._, _new_text);
_resumed.a0 = $valueChange;
