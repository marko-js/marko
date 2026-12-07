// tags/child.marko
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$scope.d().textContent = "pressed";
}));

// template.marko
const $el_getter = _el_resume("a1", 0);
const $getRef = ($scope) => function() {
	return $el_getter($scope);
};
_resumed.a0 = $getRef;
