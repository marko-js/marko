// template.marko
function $portal_detach($scope, el) {
	el.classList.remove("active");
	el.removeAttribute("data-slot");
}
const $portal_content__count = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.b, $scope._.e), 0, "a1");
const $portal_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope._, +$scope._.e + 1);
}));
const $target = /*@__PURE__*/ _let(3, ($scope) => _portal_with($scope, $scope.d, (el) => {
	const $prev = _portal_resolve($scope.S0);
	if ($prev !== el) {
		if ($prev) $portal_detach($scope, $prev);
		$scope.S0 = el;
		_attr_class_names(el, "active", 1);
		_attr(el, "data-slot", "yes");
	}
	_portal_move($scope, "Ac", el);
}));
const $count = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($portal_content__count));
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$target($scope, $scope.d === "#a" ? "#b" : "#a");
}));
