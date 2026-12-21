// track.ts
function track(where, value) {
	console.log(where, value);
	return value;
}

// template.marko
const $if = /*@__PURE__*/ _if(1, "<p> </p>", "D ", /* @__PURE__ */ _fill_global(/*@__PURE__*/ _global_path("a2"), ($scope) => _text($scope.a, track("p", $scope.$.o.x)), "o", "x", 0));
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.c);
}));
