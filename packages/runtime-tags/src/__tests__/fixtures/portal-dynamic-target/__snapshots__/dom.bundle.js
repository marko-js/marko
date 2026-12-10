// template.marko
_script("a0", ($scope) => {
	_portal_seed($scope, 0, _portal_el($scope.d, 1), (e) => e.classList.remove("active"));
	_portal_seed($scope, 1, _portal_el($scope.d, 1), (e) => e.removeAttribute("data-slot"));
});
const $portal_content__count = /*@__PURE__*/ _closure_get(5, ($scope) => _text($scope.b, $scope._.e), 0, "a2");
const $portal_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$count($scope._, +$scope._.e + 1);
}));
const $portal_content__setup = ($scope) => {
	$portal_content__count($scope);
	$portal_content__setup__script($scope);
};
const $portal = /*@__PURE__*/ _portal(2, "<button class=inc> </button>", " D ", $portal_content__setup);
const $target = /*@__PURE__*/ _let(3, ($scope) => {
	_portal_class_item($scope, 0, _portal_el($scope.d, 1), "active", 1);
	_portal_attr($scope, 1, _portal_el($scope.d, 1), "data-slot", "yes");
	$portal($scope, _portal_el($scope.d, 1));
});
const $count = /*@__PURE__*/ _let(4, /* @__PURE__ */ _closure($portal_content__count));
const $setup__script = _script("a3", ($scope) => _on($scope.a, "click", function() {
	$target($scope, $scope.d === "#a" ? "#b" : "#a");
}));
