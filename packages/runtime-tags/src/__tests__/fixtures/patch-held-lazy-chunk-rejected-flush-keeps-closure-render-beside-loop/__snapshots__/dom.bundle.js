// template.marko
const $Child_content__count = /*@__PURE__*/ _closure_get(9, ($scope) => _text($scope.a, $scope._.g), "b1");
const $count = /*@__PURE__*/ _fill_let("b5", 6, /* @__PURE__ */ _closure($Child_content__count));
const $tick__script = _script("b4", ($scope) => _lifecycle($scope, {
	onMount: function() {
		$tick($scope, +$scope.h + 1);
	},
	onUpdate: function() {
		$tick($scope, +$scope.h + 1);
	}
}));
const $tick = /*@__PURE__*/ _fill_let("b6", 7, $tick__script);
const $setup__script = _script("b3", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));
