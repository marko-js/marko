// template.marko
function $portal_detach($scope, el) {
	el.classList.remove("active");
	el.removeAttribute("data-slot");
}
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope.S0);
	if (el) $portal_detach($scope, el);
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $portal_content__count = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.b, $scope._.e), 0, "a2");
const $portal_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$count($scope._, +$scope._.e + 1);
}));
const $portal_content__setup = ($scope) => {
	$portal_content__count($scope);
	$portal_content__setup__script($scope);
};
const $target = /*@__PURE__*/ _let(3, ($scope) => _portal_with($scope, $scope.d, (el) => {
	const $prev = _portal_resolve($scope.S0);
	if ($prev !== el) {
		if ($prev) $portal_detach($scope, $prev);
		$scope.S0 = el;
		_portal_class_add(el, "active");
		_portal_attr_add(el, "data-slot", "yes");
	}
	$portal($scope, el);
}));
const $count = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($portal_content__count));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$target($scope, $scope.d === "#a" ? "#b" : "#a");
}));
const $portal = /*@__PURE__*/ _portal(2, "<button class=inc> </button>", " D ", $portal_content__setup);
