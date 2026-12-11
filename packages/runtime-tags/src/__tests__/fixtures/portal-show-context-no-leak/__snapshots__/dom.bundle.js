// template.marko
function $portal_cleanup($scope) {
	const el = document.body;
	if ($scope.S0 & 1) el.classList.remove("dark");
}
_script("a1", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $if_content__setup = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope._, false);
}));
const $if = /*@__PURE__*/ _if(0, "<!><button id=close>close</button><!>", "b ", $if_content__setup);
const $open = /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1));
