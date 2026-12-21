// track.ts
function track(where, value) {
	console.log(where, value);
	return value;
}

// template.marko
const $for = /*@__PURE__*/ _for_until_unkeyed(1, "<li> </li>", "D ", /* @__PURE__ */ _fill_global_for(/*@__PURE__*/ _global_path("a2"), 1, ($scope) => _text($scope.a, track("li", $scope.$.o.x)), "o", "x", 0));
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $for($scope, [$scope.c])));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.c + 1);
}));
