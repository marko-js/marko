// template.marko
const $if_content__title = _let(3, ($scope) => {
	_attr_input_value($scope, "a", $scope.d, $valueChange($scope));
	_text($scope.c, $scope.d);
});
const $if_content__input_post_title = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__title($scope, $scope._.g)));
const $if_content__setup__script = _script("a2", ($scope) => _attr_input_value_script($scope, "a"));
const $if_content__setup = ($scope) => {
	$if_content__input_post_title._($scope);
	$if_content__input_post_tags._($scope);
	$if_content__setup__script($scope);
};
const $if_content__input_post_tags = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _attr_input_value_default($scope, "b", $scope._.h)));
const $if = /*@__PURE__*/ _if(0, "<form method=post><input name=title><input name=tags></form><h1> </h1>", "D b lD ", $if_content__setup);
const $editing = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(9, ($scope) => $if($scope, $scope.j ? 0 : 1)));
const $setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$editing($scope, true);
}));
const $valueChange = ($scope) => (_new_title) => $if_content__title($scope, _new_title);
_resumed.a0 = $valueChange;
