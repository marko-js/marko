// template.marko
function check(count) {
	if (count === 1) throw new Error("count is 1");
	return count;
}
const $Child_content__count = /*@__PURE__*/ _closure_get(8, ($scope) => _text($scope.a, check($scope._.g)), "b1");
const $count = /*@__PURE__*/ _fill_let("b4", 6, /* @__PURE__ */ _closure($Child_content__count));
const $setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
