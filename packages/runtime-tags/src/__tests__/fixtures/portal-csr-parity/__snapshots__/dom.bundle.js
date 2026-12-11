// template.marko
_script("a0", ($scope) => {
	_portal_seed($scope, 0, document.documentElement, (e) => e.classList.remove("app"));
	if ($scope.g) _portal_seed($scope, 1, document.documentElement, (e) => e.classList.remove("is-active"));
	if ($scope.g ? "on" : "off") _portal_seed($scope, 2, document.documentElement, (e) => e.removeAttribute("data-mode"));
});
_script("a1", ($scope) => {
	if ($scope.g) _portal_seed($scope, 3, document.body, (e) => e.classList.remove("active"));
	if ($scope.h) _portal_seed($scope, 4, document.body, (e) => e.style.removeProperty("--root"));
});
_script("a2", ($scope) => {
	if ($scope._.h > 1) _portal_seed($scope, 0, _portal_el($scope._.j, 1), (e) => e.classList.remove("highlight"));
	if ($scope._.h) _portal_seed($scope, 1, _portal_el($scope._.j, 1), (e) => e.style.removeProperty("--count"));
	if ($scope._.h) _portal_seed($scope, 2, _portal_el($scope._.j, 1), (e) => e.removeAttribute("data-count"));
});
const $portal_content__count = /*@__PURE__*/ _closure_get(10, ($scope) => _text($scope.a, $scope._._.h), ($scope) => $scope._._, "a4");
const $portal_content__setup__script = _script("a3", ($scope) => _on($scope.b, "click", function() {
	$count($scope._._, +$scope._._.h + 1);
}));
const $portal_content__setup = ($scope) => {
	$portal_content__count($scope);
	$portal_content__setup__script($scope);
};
const $if_content__portal = /*@__PURE__*/ _portal(1, "<div class=modal><span class=val> </span><button id=inc>Inc</button></div>", "E l ", $portal_content__setup);
const $if_content__count__OR__target = /*@__PURE__*/ _or(2, ($scope) => {
	_portal_class_item($scope, 0, _portal_el($scope._.j, 1), "highlight", $scope._.h > 1);
	_portal_style_item($scope, 1, _portal_el($scope._.j, 1), "--count", $scope._.h);
	_portal_attr($scope, 2, _portal_el($scope._.j, 1), "data-count", $scope._.h);
	$if_content__portal($scope, _portal_el($scope._.j, 1));
});
const $if_content__count = /*@__PURE__*/ _if_closure(0, 0, $if_content__count__OR__target);
const $if_content__setup = ($scope) => {
	$if_content__count._($scope);
	$if_content__target._($scope);
};
const $if_content__target = /*@__PURE__*/ _if_closure(0, 0, $if_content__count__OR__target);
const $active = /*@__PURE__*/ _let(6, ($scope) => {
	_portal_class_item($scope, 1, document.documentElement, "is-active", $scope.g);
	_portal_attr($scope, 2, document.documentElement, "data-mode", $scope.g ? "on" : "off");
	_portal_class_item($scope, 3, document.body, "active", $scope.g);
});
const $count__closure = /*@__PURE__*/ _closure($portal_content__count);
const $count = /*@__PURE__*/ _let(7, ($scope) => {
	_portal_style_item($scope, 4, document.body, "--root", $scope.h);
	$if_content__count($scope);
	$count__closure($scope);
});
const $if = /*@__PURE__*/ _if(0, 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let(8, ($scope) => $if($scope, $scope.i ? 0 : 1));
const $target = /*@__PURE__*/ _let(9, $if_content__target);
const $setup__script = _script("a5", ($scope) => {
	_on($scope.b, "click", function() {
		$active($scope, !$scope.g);
	});
	_on($scope.c, "click", function() {
		$open($scope, !$scope.i);
	});
	_on($scope.d, "click", function() {
		$target($scope, $scope.j === "body" ? "#slot" : "body");
	});
});
