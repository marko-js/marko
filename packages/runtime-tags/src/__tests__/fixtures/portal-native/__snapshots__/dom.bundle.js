// tags/target.marko
const $input_open = ($scope, input_open) => {
	_attr_class($scope.a, input_open ? "light" : "dark");
	_attr_style($scope.a, input_open ? "color:red" : "color:blue");
};

// template.marko
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope.S0);
	if (el) {
		el.classList.remove("extra");
		_portal_style_remove(el, "--x:1");
	}
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $if_content__setup = ($scope) => _portal_with($scope, "#a", (el) => {
	_portal_cleanup($scope, $portal_cleanup);
	_attr_class_names(el, "extra", 1);
	_portal_style_add(el, "--x:1");
}, 0);
const $open = /*@__PURE__*/ _let(4, ($scope) => $input_open($scope.c, $scope.e));
const $if = /*@__PURE__*/ _if(3, 0, 0, $if_content__setup);
const $active = /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a1", ($scope) => {
	_on($scope.a, "click", function() {
		$open($scope, !$scope.e);
	});
	_on($scope.b, "click", function() {
		$active($scope, !$scope.f);
	});
});
