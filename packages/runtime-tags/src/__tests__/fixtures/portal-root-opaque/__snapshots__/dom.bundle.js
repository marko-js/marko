// template.marko
function $portal_cleanup($scope) {
	const el = document.body;
	_portal_class_cleanup($scope, 0, el);
	_portal_style_cleanup($scope, 1, el);
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $cls = /*@__PURE__*/ _let(2, ($scope) => _portal_class($scope, 0, document.body, $scope.c));
const $sty = /*@__PURE__*/ _let(3, ($scope) => _portal_style($scope, 1, document.body, $scope.d));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$cls($scope, "other");
	$sty($scope, "background: blue");
}));
