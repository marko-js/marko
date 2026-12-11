// template.marko
const $template = "<div id=slot></div><!><button id=toggle-active>Active</button><button id=toggle-open>Open</button><button id=swap-target>Swap</button>";
const $walks = "b%b b b b";
function $portal_cleanup($scope) {
	const el = document.documentElement;
	el.classList.remove("app");
	const $mask = $scope["Portal:0"];
	if ($mask) {
		if ($mask & 1) el.classList.remove("is-active");
		if ($mask & 2) el.removeAttribute("data-mode");
	}
}
_script("__tests__/template.marko_0_#portal_resume#4/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	const $mask2 = $scope["Portal:1"];
	if ($mask2) {
		if ($mask2 & 1) el.classList.remove("active");
		if ($mask2 & 2) el.style.removeProperty("--root");
	}
}
_script("__tests__/template.marko_0_#portal_resume#5/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_detach($scope, el) {
	const $mask3 = $scope["Portal:0"];
	if ($mask3) {
		if ($mask3 & 1) el.classList.remove("highlight");
		if ($mask3 & 2) el.style.removeProperty("--count");
		if ($mask3 & 4) el.removeAttribute("data-count");
		$scope["Portal:0"] = 0;
	}
}
function $portal_cleanup3($scope) {
	const el = _portal_resolve($scope["Portal:1"]);
	if (el) {
		$portal_detach($scope, el);
	}
}
_script("__tests__/template.marko_1_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
const $portal_content__count = /*@__PURE__*/ _closure_get("count/10", ($scope) => _text($scope["#text/0"], $scope._._.count), ($scope) => $scope._._, "__tests__/template.marko_2_count#0:7/subscribe");
const $portal_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope._._, +$scope._._.count + 1);
}));
const $portal_content__setup = ($scope) => {
	$portal_content__count($scope);
	$portal_content__setup__script($scope);
};
const $if_content__count__OR__$portal_target = /*@__PURE__*/ _or(3, ($scope) => _portal_with($scope, $scope.$portal_target, (el) => {
	const $prev = _portal_resolve($scope["Portal:1"]);
	if ($prev !== el) {
		if ($prev) $portal_detach($scope, $prev);
		$scope["Portal:1"] = el;
	}
	_portal_class_item($scope, 0, 1, el, "highlight", $scope._.count > 1);
	_portal_style_item($scope, 0, 2, el, "--count", $scope._.count);
	_portal_attr($scope, 0, 4, el, "data-count", $scope._.count);
}));
const $if_content__count = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__count__OR__$portal_target);
const $if_content__setup = ($scope) => {
	$if_content__count._($scope);
	$if_content__target._($scope);
	_portal_cleanup($scope, $portal_cleanup3);
};
const $if_content__$portal_target = /*@__PURE__*/ _const("$portal_target", ($scope) => {
	_portal_with($scope, $scope.$portal_target, (el) => $if_content__portal($scope, el));
	$if_content__count__OR__$portal_target($scope);
});
const $if_content__target = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__$portal_target($scope, $scope._.target));
const $if_content__portal = /*@__PURE__*/ _portal("#portal/1", "<div class=modal><span class=val> </span><button id=inc>Inc</button></div>", "E l ", $portal_content__setup);
const $active = /*@__PURE__*/ _let("active/6", ($scope) => {
	_portal_class_item($scope, 0, 1, document.documentElement, "is-active", $scope.active);
	_portal_attr($scope, 0, 2, document.documentElement, "data-mode", $scope.active ? "on" : "off");
	_portal_class_item($scope, 1, 1, document.body, "active", $scope.active);
});
const $count__closure = /*@__PURE__*/ _closure($portal_content__count);
const $count = /*@__PURE__*/ _let("count/7", ($scope) => {
	_portal_style_item($scope, 1, 2, document.body, "--root", $scope.count);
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
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.documentElement, "app");
	_portal_cleanup($scope, $portal_cleanup2);
	$active($scope, true);
	$count($scope, 1);
	$open($scope, false);
	$target($scope, "body");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
