// template.marko
function $portal_cleanup($scope) {
	const el = document.documentElement;
	el.classList.remove("app");
	const $mask = $scope.S0;
	if ($mask) {
		if ($mask & 1) el.classList.remove("is-active");
		if ($mask & 2) el.removeAttribute("data-mode");
	}
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	const $mask2 = $scope.S1;
	if ($mask2) {
		if ($mask2 & 1) el.classList.remove("active");
		if ($mask2 & 2) el.style.removeProperty("--root");
	}
}
_script("a1", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_detach($scope, el) {
	const $mask3 = $scope.S0;
	if ($mask3) {
		if ($mask3 & 1) el.classList.remove("highlight");
		if ($mask3 & 2) el.style.removeProperty("--count");
		if ($mask3 & 4) el.removeAttribute("data-count");
		$scope.S0 = 0;
	}
}
function $portal_cleanup3($scope) {
	const el = _portal_resolve($scope.S1);
	if (el) $portal_detach($scope, el);
}
_script("a2", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
const $portal_content__count = /*@__PURE__*/ _closure_get(10, ($scope) => _text($scope.a, $scope._._.h), ($scope) => $scope._._, "a4");
const $portal_content__setup__script = _script("a3", ($scope) => _on($scope.b, "click", function() {
	$count($scope._._, +$scope._._.h + 1);
}));
const $portal_content__setup = ($scope) => {
	$portal_content__count($scope);
	$portal_content__setup__script($scope);
};
const $if_content__count__OR__$portal_target = /*@__PURE__*/ _or(3, ($scope) => _portal_with($scope, $scope.c, (el) => {
	const $prev = _portal_resolve($scope.S1);
	if ($prev !== el) {
		if ($prev) $portal_detach($scope, $prev);
		$scope.S1 = el;
	}
	_portal_class_item($scope, 0, 1, el, "highlight", $scope._.h > 1);
	_portal_style_item($scope, 0, 2, el, "--count", $scope._.h);
	_portal_attr($scope, 0, 4, el, "data-count", $scope._.h);
}));
const $if_content__count = /*@__PURE__*/ _if_closure(0, 0, $if_content__count__OR__$portal_target);
const $if_content__setup = ($scope) => {
	$if_content__count._($scope);
	$if_content__target._($scope);
	_portal_cleanup($scope, $portal_cleanup3);
};
const $if_content__$portal_target = /*@__PURE__*/ _const(2, ($scope) => {
	_portal_with($scope, $scope.c, (el) => $if_content__portal($scope, el));
	$if_content__count__OR__$portal_target($scope);
});
const $if_content__target = /*@__PURE__*/ _if_closure(0, 0, ($scope) => $if_content__$portal_target($scope, $scope._.j));
const $if_content__portal = /*@__PURE__*/ _portal(1, "<div class=modal><span class=val> </span><button id=inc>Inc</button></div>", "E l ", $portal_content__setup);
const $active = /*@__PURE__*/ _let(6, ($scope) => {
	_portal_class_item($scope, 0, 1, document.documentElement, "is-active", $scope.g);
	_portal_attr($scope, 0, 2, document.documentElement, "data-mode", $scope.g ? "on" : "off");
	_portal_class_item($scope, 1, 1, document.body, "active", $scope.g);
});
const $count__closure = /*@__PURE__*/ _closure($portal_content__count);
const $count = /*@__PURE__*/ _let(7, ($scope) => {
	_portal_style_item($scope, 1, 2, document.body, "--root", $scope.h);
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
