// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><div id=a></div><div id=b></div><button class=move>move</button></body></html>";
const $walks = "DbDc m";
function $portal_detach($scope, el) {
	el.classList.remove("active");
	el.removeAttribute("data-slot");
}
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		$portal_detach($scope, el);
	}
}
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $portal_content__count = /*@__PURE__*/ _closure_get("count/5", ($scope) => _text($scope["#text/1"], $scope._.count), 0, "__tests__/template.marko_1_count#0:4/subscribe");
const $portal_content__setup__script = _script("__tests__/template.marko_1", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope._, +$scope._.count + 1);
}));
const $portal_content__setup = ($scope) => {
	$portal_content__count($scope);
	$portal_content__setup__script($scope);
};
const $target = /*@__PURE__*/ _let("target/3", ($scope) => _portal_with($scope, $scope.target, (el) => {
	const $prev = _portal_resolve($scope["Portal:0"]);
	if ($prev !== el) {
		if ($prev) $portal_detach($scope, $prev);
		$scope["Portal:0"] = el;
		_debug_portal_class_add(el, "active");
		_debug_portal_attr_add(el, "data-slot", "yes");
	}
	$portal($scope, el);
}));
const $count__closure = /*@__PURE__*/ _closure($portal_content__count);
const $count = /*@__PURE__*/ _let("count/4", $count__closure);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$target($scope, $scope.target === "#a" ? "#b" : "#a");
}));
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	$target($scope, "#a");
	$count($scope, 0);
	$setup__script($scope);
}
const $portal = /*@__PURE__*/ _portal("#portal/2", "<button class=inc> </button>", " D ", $portal_content__setup);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
