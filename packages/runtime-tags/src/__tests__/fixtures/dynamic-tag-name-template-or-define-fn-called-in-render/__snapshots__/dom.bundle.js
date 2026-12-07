// tags/child.marko
const $setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$scope.d();
}));

// template.marko
const $Keeper_content__ref = /*@__PURE__*/ _const(4);
const $Keeper_content__setup = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$scope.e().textContent = "kept";
}));
const $Keeper_content__$params = ($scope, $params2) => $Keeper_content__ref($scope, $params2[0].getRef());
const $Keeper_content = _content("a2", "<button>keep</button>", " ", $Keeper_content__setup, $Keeper_content__$params);
const $el_getter = _el_resume("a1", 0);
const $getRef = ($scope) => function() {
	return $el_getter($scope);
};
_resumed.a0 = $getRef;
