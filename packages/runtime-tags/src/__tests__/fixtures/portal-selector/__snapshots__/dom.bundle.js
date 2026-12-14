// template.marko
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope.S1);
	if (el) el.classList.remove("taken");
}
_script("a2", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $if_content__portal = /*@__PURE__*/ _portal("<span>modal</span>");
const $if_content__setup__script = _script("a3", ($scope) => _portal_with($scope, "div:not(.taken)", (el) => _portal_on($scope, 0, el, "click", function(e, el) {
	el.setAttribute("data-hit", "yes");
}), 1));
const $if_content__setup = ($scope) => {
	_portal_with($scope, "div:not(.taken)", (el) => {
		_portal_cleanup($scope, $portal_cleanup);
		_attr_class_names(el, "taken", 1);
		$if_content__portal($scope, el);
	}, 1);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if(1, 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let(3, ($scope) => $if($scope, $scope.d ? 0 : 1));
const $setup__script = _script("a4", ($scope) => {
	_on($scope.a, "click", function() {
		$open($scope, !$scope.d);
	});
	_portal_with($scope, "aside:not(.taken)", (el) => _portal_on($scope, 0, el, "click", function(e, el) {
		el.setAttribute("data-hit", "yes");
	}), 1);
});
