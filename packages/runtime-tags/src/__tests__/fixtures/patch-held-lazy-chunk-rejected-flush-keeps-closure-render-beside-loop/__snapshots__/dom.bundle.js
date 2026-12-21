// template.marko
const $Child_content__count = /*@__PURE__*/ _closure_get_setup("b4", 9, ($scope) => _text($scope.a, $scope._.g));
const $count = /*@__PURE__*/ _fill("b5", /*@__PURE__*/ _let(6, /* @__PURE__ */ _closure($Child_content__count)));
const $tick__script = _script("b1", ($scope) => _lifecycle($scope, {
	onMount: function() {
		$tick($scope, +$scope.h + 1);
	},
	onUpdate: function() {
		$tick($scope, +$scope.h + 1);
	}
}));
const $tick = /*@__PURE__*/ _fill("b6", /*@__PURE__*/ _let(7, $tick__script));
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
