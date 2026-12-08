// template.marko
const $for_content__setup = _script("a0", ($scope) => _on($scope.a, "click", function() {
	document.getElementById("out").textContent = $scope.c;
}));
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<button class=call>call</button>", " ", $for_content__setup, /* @__PURE__ */ _const(2));
const $n = /*@__PURE__*/ _let(2, ($scope) => $for($scope, [[(() => "v:" + $scope.c)()]]));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.c + 1);
}));
