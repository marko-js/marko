// template.marko
const $Keeper_content__setup = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$scope.d().textContent = "pressed";
}));
const $el_getter = _el_resume("a1", 0);
const $getRef = ($scope) => function() {
	return $el_getter($scope);
};
_resumed.a0 = $getRef;
