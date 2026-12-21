// template.marko
function check(count) {
	if (count === 1) throw new Error("count is 1");
	return count;
}
const $Child_content__count = /*@__PURE__*/ _closure_get_setup("b3", 8, ($scope) => _text($scope.a, check($scope._.g)));
const $count = /*@__PURE__*/ _fill("b4", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($Child_content__count)));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
