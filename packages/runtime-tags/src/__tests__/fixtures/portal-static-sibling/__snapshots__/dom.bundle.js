// tags/todo-list.marko
const $for_content__$params = ($scope, i) => _text($scope.a, i);
const $for = /*@__PURE__*/ _for_of_unkeyed(1, "<p> </p>", "D ", 0, $for_content__$params);
const $open = /*@__PURE__*/ _let(2, ($scope) => {
	_attr_class($scope.b, $scope.c ? "open" : "closed");
	$for($scope, [$scope.c ? [1, 2] : []]);
});
const $setup__script = _script("d0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.c);
}));

// tags/list-footer.marko
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope.S0);
	if (el) el.classList.remove("extra");
}
_script("c0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
