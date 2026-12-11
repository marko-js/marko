// template.marko
const $template = "<div id=slot></div><!><button id=toggle-active>Active</button><button id=toggle-open>Open</button><button id=swap-target>Swap</button>";
const $walks = "b%b b b b";
_script("__tests__/template.marko_0_#portal_resume#4/portal", ($scope) => {
	_portal_seed($scope, 0, _portal_el("html"), (e) => e.classList.remove("app"));
	if ($scope.active) _portal_seed($scope, 1, _portal_el("html"), (e) => e.classList.remove("is-active"));
	if ($scope.active ? "on" : "off") _portal_seed($scope, 2, _portal_el("html"), (e) => e.removeAttribute("data-mode"));
});
_script("__tests__/template.marko_0_#portal_resume#5/portal", ($scope) => {
	if ($scope.active) _portal_seed($scope, 3, _portal_el("body"), (e) => e.classList.remove("active"));
	if ($scope.count) _portal_seed($scope, 4, _portal_el("body"), (e) => e.style.removeProperty("--root"));
});
_script("__tests__/template.marko_1_#portal_resume#0/portal", ($scope) => {
	if ($scope._.count > 1) _portal_seed($scope, 0, _portal_el($scope._.target, 1), (e) => e.classList.remove("highlight"));
	if ($scope._.count) _portal_seed($scope, 1, _portal_el($scope._.target, 1), (e) => e.style.removeProperty("--count"));
	if ($scope._.count) _portal_seed($scope, 2, _portal_el($scope._.target, 1), (e) => e.removeAttribute("data-count"));
});
const $portal_content__count = /*@__PURE__*/ _closure_get("count/10", ($scope) => _text($scope["#text/0"], $scope._._.count), ($scope) => $scope._._, "__tests__/template.marko_2_count#0:7/subscribe");
const $portal_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope._._, +$scope._._.count + 1);
}));
const $portal_content__setup = ($scope) => {
	$portal_content__count($scope);
	$portal_content__setup__script($scope);
};
const $if_content__portal = /*@__PURE__*/ _portal("#portal/1", "<div class=modal><span class=val> </span><button id=inc>Inc</button></div>", "E l ", $portal_content__setup);
const $if_content__count__OR__target = /*@__PURE__*/ _or(2, ($scope) => {
	_portal_class_item($scope, 0, _portal_el($scope._.target, 1), "highlight", $scope._.count > 1);
	_portal_style_item($scope, 1, _portal_el($scope._.target, 1), "--count", $scope._.count);
	_portal_attr($scope, 2, _portal_el($scope._.target, 1), "data-count", $scope._.count);
	$if_content__portal($scope, _portal_el($scope._.target, 1));
});
const $if_content__count = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__count__OR__target);
const $if_content__setup = ($scope) => {
	$if_content__count._($scope);
	$if_content__target._($scope);
};
const $if_content__target = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__count__OR__target);
const $active = /*@__PURE__*/ _let("active/6", ($scope) => {
	_portal_class_item($scope, 1, _portal_el("html"), "is-active", $scope.active);
	_portal_attr($scope, 2, _portal_el("html"), "data-mode", $scope.active ? "on" : "off");
	_portal_class_item($scope, 3, _portal_el("body"), "active", $scope.active);
});
const $count__closure = /*@__PURE__*/ _closure($portal_content__count);
const $count = /*@__PURE__*/ _let("count/7", ($scope) => {
	_portal_style_item($scope, 4, _portal_el("body"), "--root", $scope.count);
	$if_content__count($scope);
	$count__closure($scope);
});
const $if = /*@__PURE__*/ _if("#text/0", 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let("open/8", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $target = /*@__PURE__*/ _let("target/9", $if_content__target);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$active($scope, !$scope.active);
	});
	_on($scope["#button/2"], "click", function() {
		$open($scope, !$scope.open);
	});
	_on($scope["#button/3"], "click", function() {
		$target($scope, $scope.target === "body" ? "#slot" : "body");
	});
});
function $setup($scope) {
	_portal_class_item($scope, 0, _portal_el("html"), "app", 1);
	$active($scope, true);
	$count($scope, 1);
	$open($scope, false);
	$target($scope, "body");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
