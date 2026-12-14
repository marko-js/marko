// template.marko
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("foo");
	el.removeAttribute("data-mode");
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("foo");
	el.removeAttribute("data-mode");
}
_script("a1", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $else_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_attr_class_names(document.body, "foo", 1);
	_attr(document.body, "data-mode", "closed");
});
const $if_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_attr_class_names(document.body, "foo", 1);
	_attr(document.body, "data-mode", "open");
});
const $if = /*@__PURE__*/ _if(1, 0, 0, $if_content__setup, 0, 0, $else_content__setup);
const $open = /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.c);
}));
