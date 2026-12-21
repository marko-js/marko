// template.marko
const $if_content__input_post_title = /*@__PURE__*/ _register("a2", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _attr_input_value_default($scope, "a", $scope._.f)));
const $if = /*@__PURE__*/ _if(0, "<form method=post><input name=title></form>", "D ", $if_content__input_post_title);
const $editing = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$editing($scope, true);
}));
