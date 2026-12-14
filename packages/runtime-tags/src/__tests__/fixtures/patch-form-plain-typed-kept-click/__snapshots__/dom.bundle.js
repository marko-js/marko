// template.marko
const $if_content__input_post_title = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _attr_input_value_default($scope, "a", $scope._.f), "a0");
const $if = /*@__PURE__*/ _if(0, "<form method=post><input name=title></form>", "D ", $if_content__input_post_title);
const $editing = /*@__PURE__*/ _fill_let("a2", 6, ($scope) => $if($scope, $scope.g ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$editing($scope, true);
}));
