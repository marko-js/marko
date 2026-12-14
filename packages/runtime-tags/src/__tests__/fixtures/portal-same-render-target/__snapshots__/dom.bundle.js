// template.marko
function $portal_detach($scope, el) {
	el.classList.remove("ready");
}
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope.S0);
	if (el) $portal_detach($scope, el);
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $if_content__slotId = /*@__PURE__*/ _if_closure(1, 0, ($scope) => _portal_with($scope, `#${$scope._.d}`, (el) => {
	const $prev = _portal_resolve($scope.S0);
	if ($prev !== el) {
		if ($prev) $portal_detach($scope, $prev);
		$scope.S0 = el;
		_attr_class_names(el, "ready", 1);
	}
	_portal_move($scope, "Ab", el);
}));
const $if_content__setup = ($scope) => {
	$if_content__slotId._($scope);
	$scope.Ab = $if_content__portal;
	_portal_cleanup($scope, $portal_cleanup);
};
const $if_content__portal = /*@__PURE__*/ _portal("<span class=inner>Teleported</span>");
const $if = /*@__PURE__*/ _if(1, 0, 0, $if_content__setup);
const $show = /*@__PURE__*/ _let(4, ($scope) => $if($scope, $scope.e ? 0 : 1));
const $setup__script = _script("a1", ($scope) => _on($scope.c, "click", function() {
	$show($scope, !$scope.e);
}));
